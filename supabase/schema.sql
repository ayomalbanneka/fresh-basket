-- Fresh Basket database schema
-- Run this whole file once in the Supabase SQL Editor on a new project.
-- Then load products with scripts/import-dummyjson.mjs and scripts/seed-products.sql.

------------------------------------------------------------
-- Products (public, read-only for the app)
------------------------------------------------------------

create table public.products (
  id text primary key,
  name text not null,
  unit text not null,
  price numeric(10,2) not null check (price >= 0),
  category text not null check (category in ('Fruit','Vegetables','Dairy','Meat','Pantry','Drinks')),
  art text,
  image text,
  in_stock boolean not null default true,
  organic boolean not null default false,
  rating numeric(2,1),
  review_count integer not null default 0,
  tags text[] not null default '{}',
  description text not null default '',
  sizes text[] not null default '{}',
  sort_order integer not null default 0
);

alter table public.products enable row level security;

create policy "Anyone can read products"
  on public.products for select
  to anon, authenticated
  using (true);

revoke all on table public.products from anon, authenticated;
grant select on table public.products to anon, authenticated;

------------------------------------------------------------
-- Favourites and cart (one set per signed-in user)
------------------------------------------------------------

create table public.favourites (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  product_id text not null references public.products (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.cart_items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  product_id text not null references public.products (id) on delete cascade,
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

alter table public.favourites enable row level security;
alter table public.cart_items enable row level security;

create policy "Read own favourites" on public.favourites
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add own favourites" on public.favourites
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Remove own favourites" on public.favourites
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Read own cart" on public.cart_items
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add to own cart" on public.cart_items
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change own cart" on public.cart_items
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Remove from own cart" on public.cart_items
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on table public.favourites from anon, authenticated;
revoke all on table public.cart_items from anon, authenticated;
grant select, insert, delete on public.favourites to authenticated;
grant select, insert, update, delete on public.cart_items to authenticated;

------------------------------------------------------------
-- Orders (written only by the functions below)
------------------------------------------------------------

create sequence public.order_number_seq start 20419;

create table public.orders (
  id text primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  status text not null default 'placed'
    check (status in ('placed','packed','shipped','out_for_delivery','delivered','cancelled')),
  subtotal numeric(10,2) not null,
  delivery numeric(10,2) not null,
  discount numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  promo_code text,
  payment text not null,
  slot text not null,
  eta text not null,
  address text not null,
  item_count integer not null,
  history jsonb not null default '{}'::jsonb,
  placed_at timestamptz not null default now()
);
create index orders_user_placed_idx on public.orders (user_id, placed_at desc);

create table public.order_items (
  id bigint generated always as identity primary key,
  order_id text not null references public.orders (id) on delete cascade,
  product_id text not null,
  name text not null,
  unit text not null,
  price numeric(10,2) not null,
  quantity integer not null check (quantity > 0),
  image text
);
create index order_items_order_idx on public.order_items (order_id);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Read own orders" on public.orders
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "Read own order items" on public.order_items
  for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_id and o.user_id = (select auth.uid())
  ));

revoke all on table public.orders from anon, authenticated;
revoke all on table public.order_items from anon, authenticated;
grant select on public.orders to authenticated;
grant select on public.order_items to authenticated;

-- Prices the caller's saved cart from the products table, writes the order
-- and its lines, and empties the cart, all in one transaction.
-- Keep the delivery fee and promo in sync with src/utils/pricing.ts.
create or replace function public.place_order(
  p_slot text,
  p_eta text,
  p_payment text,
  p_address text,
  p_promo text default null
) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_subtotal numeric(10,2);
  v_count integer;
  v_delivery constant numeric(10,2) := 300;
  v_discount numeric(10,2) := 0;
  v_promo text := nullif(upper(trim(p_promo)), '');
  v_id text;
  v_now bigint := (extract(epoch from now()) * 1000)::bigint;
begin
  if v_user is null then
    raise exception 'Not signed in';
  end if;

  if exists (
    select 1 from public.cart_items c
    join public.products p on p.id = c.product_id
    where c.user_id = v_user and not p.in_stock
  ) then
    raise exception 'An item in your cart is out of stock';
  end if;

  select coalesce(sum(p.price * c.quantity), 0), coalesce(sum(c.quantity), 0)
    into v_subtotal, v_count
  from public.cart_items c
  join public.products p on p.id = c.product_id
  where c.user_id = v_user;

  if v_count = 0 then
    raise exception 'Your cart is empty';
  end if;

  if v_promo = 'FRESH10' then
    v_discount := least(200, v_subtotal);
  else
    v_promo := null;
  end if;

  v_id := 'FB-' || nextval('public.order_number_seq')::text;

  insert into public.orders
    (id, user_id, subtotal, delivery, discount, total, promo_code,
     payment, slot, eta, address, item_count, history)
  values
    (v_id, v_user, v_subtotal, v_delivery, v_discount,
     v_subtotal + v_delivery - v_discount, v_promo,
     p_payment, p_slot, p_eta, p_address, v_count,
     jsonb_build_object('placed', v_now));

  insert into public.order_items
    (order_id, product_id, name, unit, price, quantity, image)
  select v_id, p.id, p.name, p.unit, p.price, c.quantity, p.image
  from public.cart_items c
  join public.products p on p.id = c.product_id
  where c.user_id = v_user
  order by c.created_at;

  delete from public.cart_items where user_id = v_user;

  return v_id;
end;
$$;

-- Development helper behind the "Advance status (dev only)" button.
-- Drop it before a real release.
create or replace function public.advance_order(p_order_id text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_flow text[] := array['placed','packed','shipped','out_for_delivery','delivered'];
  v_status text;
  v_idx integer;
  v_next text;
begin
  select status into v_status from public.orders
  where id = p_order_id and user_id = auth.uid();

  if v_status is null then
    raise exception 'Order not found';
  end if;

  v_idx := array_position(v_flow, v_status);
  if v_idx is null or v_idx = array_length(v_flow, 1) then
    return;
  end if;

  v_next := v_flow[v_idx + 1];
  update public.orders
  set status = v_next,
      history = history || jsonb_build_object(v_next, (extract(epoch from now()) * 1000)::bigint)
  where id = p_order_id and user_id = auth.uid();
end;
$$;

revoke all on function public.place_order(text, text, text, text, text) from public, anon;
revoke all on function public.advance_order(text) from public, anon;
grant execute on function public.place_order(text, text, text, text, text) to authenticated;
grant execute on function public.advance_order(text) to authenticated;

------------------------------------------------------------
-- Saved addresses
------------------------------------------------------------

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  label text not null check (char_length(label) between 1 and 30),
  line text not null check (char_length(line) between 1 and 200),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index addresses_user_idx on public.addresses (user_id, created_at);

alter table public.addresses enable row level security;

create policy "Read own addresses" on public.addresses
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add own addresses" on public.addresses
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change own addresses" on public.addresses
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Remove own addresses" on public.addresses
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on table public.addresses from anon, authenticated;
grant select, insert, update, delete on public.addresses to authenticated;

create or replace function public.set_default_address(p_id uuid)
returns void
language sql
security invoker
set search_path = ''
as $$
  update public.addresses
  set is_default = (id = p_id)
  where user_id = (select auth.uid())
    and exists (
      select 1 from public.addresses a
      where a.id = p_id and a.user_id = (select auth.uid())
    );
$$;

revoke all on function public.set_default_address(uuid) from public, anon;
grant execute on function public.set_default_address(uuid) to authenticated;
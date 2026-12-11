import type { Order, OrderLine, OrderStatus } from "@/data/orders";
import { supabase } from "@/lib/Supabase";

type ItemRow = {
  product_id: string;
  name: string;
  unit: string;
  price: number | string;
  quantity: number;
  image: string | null;
};

type OrderRow = {
  id: string;
  status: string;
  subtotal: number | string;
  delivery: number | string;
  discount: number | string;
  total: number | string;
  promo_code: string | null;
  payment: string;
  slot: string;
  eta: string;
  address: string;
  item_count: number;
  history: Record<string, number>;
  placed_at: string;
  order_items: ItemRow[];
};

function toOrder(row: OrderRow): Order {
  const lines: OrderLine[] = row.order_items.map((i) => ({
    productId: i.product_id,
    name: i.name,
    unit: i.unit,
    price: Number(i.price),
    quantity: i.quantity,
    image: i.image ?? undefined,
  }));

  return {
    id: row.id,
    status: row.status as OrderStatus,
    lines,
    itemCount: row.item_count,
    subtotal: Number(row.subtotal),
    delivery: Number(row.delivery),
    discount: Number(row.discount),
    promoCode: row.promo_code,
    total: Number(row.total),
    payment: row.payment,
    slot: row.slot,
    eta: row.eta,
    address: row.address,
    placedAt: new Date(row.placed_at).getTime(),
    history: row.history as Order["history"],
  };
}

const SELECT = "*, order_items(*)";

export async function fetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(SELECT)
    .order("placed_at", { ascending: false })
    .order("id", { referencedTable: "order_items" });
  if (error) throw error;
  return ((data ?? []) as OrderRow[]).map(toOrder);
}

export async function fetchOrder(id: string): Promise<Order> {
  const { data, error } = await supabase
    .from("orders")
    .select(SELECT)
    .eq("id", id)
    .order("id", { referencedTable: "order_items" })
    .single();
  if (error) throw error;
  return toOrder(data as OrderRow);
}

export async function placeOrderRemote(input: {
  slot: string;
  eta: string;
  payment: string;
  address: string;
  promo: string | null;
}): Promise<string> {
  const { data, error } = await supabase.rpc("place_order", {
    p_slot: input.slot,
    p_eta: input.eta,
    p_payment: input.payment,
    p_address: input.address,
    p_promo: input.promo,
  });
  if (error) throw error;
  return data as string;
}

export async function advanceOrderRemote(id: string) {
  const { error } = await supabase.rpc("advance_order", { p_order_id: id });
  if (error) throw error;
}

export function orderErrorMessage(e: unknown): string {
  const message = e instanceof Error ? e.message : String((e as { message?: string })?.message ?? "");
  if (/network|fetch/i.test(message)) {
    return "Can't reach the server. Check your connection and try again.";
  }
  return message || "Something went wrong. Please try again.";
}
import { supabase } from "@/lib/Supabase";

async function currentUserId() {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}

export async function fetchFavourites(): Promise<string[]> {
  const { data, error } = await supabase
    .from("favourites")
    .select("product_id")
    .order("created_at");
  if (error) throw error;
  return (data ?? []).map((row) => row.product_id as string);
}

export async function addFavourite(productId: string) {
  const userId = await currentUserId();
  if (!userId) return;
  const { error } = await supabase
    .from("favourites")
    .upsert(
      { user_id: userId, product_id: productId },
      { onConflict: "user_id,product_id", ignoreDuplicates: true },
    );
  if (error) throw error;
}

export async function removeFavourite(productId: string) {
  const userId = await currentUserId();
  if (!userId) return;
  const { error } = await supabase
    .from("favourites")
    .delete()
    .eq("user_id", userId)
    .eq("product_id", productId);
  if (error) throw error;
}

export async function fetchCart(): Promise<Record<string, number>> {
  const { data, error } = await supabase
    .from("cart_items")
    .select("product_id, quantity")
    .order("created_at");
  if (error) throw error;
  return Object.fromEntries(
    (data ?? []).map((row) => [row.product_id as string, row.quantity as number]),
  );
}

export async function setCartQuantity(productId: string, quantity: number) {
  const userId = await currentUserId();
  if (!userId) return;

  if (quantity <= 0) {
    const { error } = await supabase
      .from("cart_items")
      .delete()
      .eq("user_id", userId)
      .eq("product_id", productId);
    if (error) throw error;
    return;
  }

  const { error } = await supabase
    .from("cart_items")
    .upsert(
      { user_id: userId, product_id: productId, quantity },
      { onConflict: "user_id,product_id" },
    );
  if (error) throw error;
}
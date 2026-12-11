import { useProductLookup } from "@/hooks/useProducts";
import { selectCartCount, useShopStore } from "@/store/useShopStore";
import { promoCodes, summarise } from "@/utils/pricing";

export function useCartSummary() {
  const productById = useProductLookup();
  const cart = useShopStore((s) => s.cart);
  const promo = useShopStore((s) => s.promo);
  const count = useShopStore(selectCartCount);

  const lines = Object.entries(cart).flatMap(([id, quantity]) => {
    const product = productById(id);
    return product ? [{ product, quantity }] : [];
  });

  const subtotal = lines.reduce(
    (sum, l) => sum + l.product.price * l.quantity,
    0,
  );
  const { delivery, discount, total } = summarise(
    subtotal,
    promo ? (promoCodes.get(promo) ?? 0) : 0,
  );

  return { lines, count, subtotal, delivery, discount, total, promo };
}
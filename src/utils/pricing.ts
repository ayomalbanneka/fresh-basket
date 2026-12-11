export const DELIVERY_FEE = 2.5;

export const promoCodes = new Map<string, number>([["FRESH10", 1]]);

export function summarise(subtotal: number, promoDiscount: number) {
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const discount = Math.min(promoDiscount, subtotal);
  return { delivery, discount, total: subtotal + delivery - discount };
}
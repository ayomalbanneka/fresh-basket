import type { ArtKey } from "@/data/art";

export type OrderStatus =
  | "placed"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export const statusLabels: Record<OrderStatus, string> = {
  placed: "Placed",
  packed: "Packed",
  shipped: "Shipped",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const activeStatuses: OrderStatus[] = [
  "placed",
  "packed",
  "shipped",
  "out_for_delivery",
];

export const statusFlow: OrderStatus[] = [
  "placed",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
];

export type OrderLine = {
  productId: string;
  name: string;
  unit: string;
  price: number;
  quantity: number;
  art?: ArtKey;
  image?: string;
};

export type Order = {
  id: string;
  status: OrderStatus;
  lines: OrderLine[];
  itemCount: number;
  subtotal: number;
  delivery: number;
  discount: number;
  promoCode: string | null;
  total: number;
  payment: string;
  slot: string;
  eta: string;
  address: string;
  placedAt: number;
  history: Partial<Record<OrderStatus, number>>;
};
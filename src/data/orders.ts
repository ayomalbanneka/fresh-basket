import { productById } from "@/data/products";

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

export type OrderLine = {
  productId: string;
  name: string;
  unit: string;
  price: number;
  quantity: number;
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
};

// Sample history so the screen has something to show. Replaced by Supabase later.
function line(productId: string, quantity: number): OrderLine {
  const p = productById(productId)!;
  return { productId, name: p.name, unit: p.unit, price: p.price, quantity };
}

const date = (y: number, m: number, d: number) =>
  new Date(y, m - 1, d, 10).getTime();

function sample(
  id: string,
  status: OrderStatus,
  placedAt: number,
  lines: OrderLine[],
): Order {
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const delivery = 2.5;
  return {
    id,
    status,
    placedAt,
    lines,
    itemCount: lines.reduce((s, l) => s + l.quantity, 0),
    subtotal,
    delivery,
    discount: 0,
    promoCode: null,
    total: subtotal + delivery,
    payment: "Visa ending 4417",
    slot: "Today 6–8 PM",
    eta: "today, 6:00 to 8:00 PM",
    address: "Home, 24 Garden Lane, Apt 3B",
  };
}

export const seedOrders: Order[] = [
  sample("FB-20418", "out_for_delivery", date(2026, 11, 27), [
    line("avocados", 1),
    line("carrots", 1),
    line("bananas", 1),
  ]),
  sample("FB-20377", "delivered", date(2026, 11, 18), [
    line("avocados", 2),
    line("eggs", 1),
    line("bread", 1),
    line("oranges", 1),
    line("bananas", 1),
  ]),
  sample("FB-20311", "delivered", date(2026, 11, 2), [
    line("carrots", 1),
    line("bread", 1),
  ]),
  sample("FB-20290", "cancelled", date(2026, 10, 26), [
    line("tomatoes", 2),
    line("carrots", 1),
    line("milk", 1),
  ]),
];
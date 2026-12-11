import type { ArtKey } from "@/data/art";
import { DELIVERY_FEE } from "@/utils/pricing";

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

// Sample history so the screen has something to show. Replaced by Supabase later.
const sampleProducts: Record<
  string,
  { name: string; unit: string; price: number; art: ArtKey }
> = {
  avocados: { name: "Avocados", unit: "2 pcs", price: 1440, art: "avocado" },
  carrots: { name: "Carrots", unit: "500 g", price: 450, art: "carrot" },
  bananas: { name: "Bananas", unit: "6 pcs", price: 580, art: "banana" },
  eggs: { name: "Eggs", unit: "12 pcs", price: 1340, art: "eggs" },
  bread: { name: "Sourdough Bread", unit: "400 g", price: 1120, art: "bread" },
  oranges: { name: "Oranges", unit: "1 kg", price: 1220, art: "orange" },
  tomatoes: { name: "Tomatoes", unit: "500 g", price: 830, art: "tomato" },
  milk: { name: "Whole Milk", unit: "1 L", price: 610, art: "milk" },
};

function line(productId: string, quantity: number): OrderLine {
  const p = sampleProducts[productId];
  return {
    productId,
    name: p.name,
    unit: p.unit,
    price: p.price,
    art: p.art,
    quantity,
  };
}

const at = (y: number, m: number, d: number, h: number, min: number) =>
  new Date(y, m - 1, d, h, min).getTime();

function sample(
  id: string,
  status: OrderStatus,
  history: Order["history"],
  lines: OrderLine[],
): Order {
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const delivery = DELIVERY_FEE;
  return {
    id,
    status,
    history,
    placedAt: history.placed ?? 0,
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
    address: "24 Garden Lane, Apt 3B",
  };
}

export const seedOrders: Order[] = [
  sample(
    "FB-20418",
    "out_for_delivery",
    {
      placed: at(2026, 11, 27, 9, 41),
      packed: at(2026, 11, 27, 10, 15),
      shipped: at(2026, 11, 27, 11, 30),
      out_for_delivery: at(2026, 11, 27, 16, 50),
    },
    [line("avocados", 1), line("carrots", 1), line("bananas", 1)],
  ),
  sample(
    "FB-20377",
    "delivered",
    {
      placed: at(2026, 11, 18, 8, 20),
      packed: at(2026, 11, 18, 9, 5),
      shipped: at(2026, 11, 18, 10, 10),
      out_for_delivery: at(2026, 11, 18, 15, 30),
      delivered: at(2026, 11, 18, 18, 40),
    },
    [
      line("avocados", 2),
      line("eggs", 1),
      line("bread", 1),
      line("oranges", 1),
      line("bananas", 1),
    ],
  ),
  sample(
    "FB-20311",
    "delivered",
    {
      placed: at(2026, 11, 2, 12, 10),
      packed: at(2026, 11, 2, 12, 50),
      shipped: at(2026, 11, 2, 14, 0),
      out_for_delivery: at(2026, 11, 2, 17, 15),
      delivered: at(2026, 11, 2, 18, 25),
    },
    [line("carrots", 1), line("bread", 1)],
  ),
  sample(
    "FB-20290",
    "cancelled",
    {
      placed: at(2026, 10, 26, 11, 5),
      cancelled: at(2026, 10, 26, 11, 40),
    },
    [line("tomatoes", 2), line("carrots", 1), line("milk", 1)],
  ),
];
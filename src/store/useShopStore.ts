import { seedOrders, statusFlow, type Order } from "@/data/orders";
import { seedRecents } from "@/data/search";
import { create } from "zustand";

type ShopState = {
  cart: Record<string, number>;
  favourites: string[];
  increase: (id: string) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
  toggleFavourite: (id: string) => void;
  addMany: (id: string, qty: number) => void;
  restoreFavourite: (id: string, index: number) => void;
  setCart: (cart: Record<string, number>) => void;
  restoreLine: (id: string, qty: number, index: number) => void;
  promo: string | null;
  orders: Order[];
  setPromo: (code: string | null) => void;
  placeOrder: (order: Order) => void;
  advanceOrder: (id: string) => void;
  recentSearches: string[];
  addRecent: (term: string) => void;
  removeRecent: (term: string) => void;
  clearRecents: () => void;
};

export const useShopStore = create<ShopState>((set) => ({
  cart: {},
  promo: null,
  orders: seedOrders,

  setPromo: (code) => set({ promo: code }),

  placeOrder: (order) =>
    set((s) => ({ orders: [order, ...s.orders], cart: {}, promo: null })),

  favourites: [],

  increase: (id) =>
    set((s) => ({ cart: { ...s.cart, [id]: (s.cart[id] ?? 0) + 1 } })),

  addMany: (id, qty) =>
    set((s) => ({ cart: { ...s.cart, [id]: (s.cart[id] ?? 0) + qty } })),

  decrease: (id) =>
    set((s) => {
      const next = { ...s.cart };
      if ((next[id] ?? 0) <= 1) delete next[id];
      else next[id] -= 1;
      return { cart: next };
    }),

  remove: (id) =>
    set((s) => {
      const next = { ...s.cart };
      delete next[id];
      return { cart: next };
    }),

  toggleFavourite: (id) =>
    set((s) => ({
      favourites: s.favourites.includes(id)
        ? s.favourites.filter((f) => f !== id)
        : [...s.favourites, id],
    })),

  restoreFavourite: (id, index) =>
    set((s) =>
      s.favourites.includes(id)
        ? s
        : {
          favourites: [
            ...s.favourites.slice(0, index),
            id,
            ...s.favourites.slice(index),
          ],
        },
    ),

  setCart: (cart) => set({ cart }),

  restoreLine: (id, qty, index) =>
    set((s) => {
      if (id in s.cart) return s;
      const entries = Object.entries(s.cart);
      entries.splice(index, 0, [id, qty]);
      return { cart: Object.fromEntries(entries) };
    }),

  advanceOrder: (id) =>
    set((s) => ({
      orders: s.orders.map((o) => {
        if (o.id !== id) return o;
        const next = statusFlow[statusFlow.indexOf(o.status) + 1];
        if (!next) return o;
        return { ...o, status: next, history: { ...o.history, [next]: Date.now() } };
      }),
    })),

  recentSearches: seedRecents,

  addRecent: (term) =>
    set((s) => ({
      recentSearches: [
        term,
        ...s.recentSearches.filter((r) => r.toLowerCase() !== term.toLowerCase()),
      ].slice(0, 8),
    })),

  removeRecent: (term) =>
    set((s) => ({ recentSearches: s.recentSearches.filter((r) => r !== term) })),

  clearRecents: () => set({ recentSearches: [] }),
}));

export const selectCartCount = (s: ShopState) =>
  Object.values(s.cart).reduce((sum, qty) => sum + qty, 0);
import { create } from "zustand";

type ShopState = {
  cart: Record<string, number>;
  favourites: string[];
  increase: (id: string) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
  toggleFavourite: (id: string) => void;
};

export const useShopStore = create<ShopState>((set) => ({
  cart: {},
  favourites: [],

  increase: (id) =>
    set((s) => ({ cart: { ...s.cart, [id]: (s.cart[id] ?? 0) + 1 } })),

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
}));

export const selectCartCount = (s: ShopState) =>
  Object.values(s.cart).reduce((sum, qty) => sum + qty, 0);
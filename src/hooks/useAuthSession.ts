import { seedOrders } from "@/data/orders";
import { seedRecents } from "@/data/search";
import { supabase } from "@/lib/Supabase";
import { toAppUser } from "@/services/auth";
import { useAppStore } from "@/store/useAppStore";
import { useShopStore } from "@/store/useShopStore";
import { useEffect, useState } from "react";

const resetShopData = () =>
  useShopStore.setState({
    cart: {},
    favourites: [],
    promo: null,
    recentSearches: seedRecents,
    orders: seedOrders,
  });

// Returns true once the saved session (if any) has been looked up.
export function useAuthSession() {
  const setUser = useAppStore((s) => s.setUser);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setUser(data.session ? toAppUser(data.session.user) : null);
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session ? toAppUser(session.user) : null);
      if (event === "SIGNED_OUT") resetShopData();
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [setUser]);

  return ready;
}
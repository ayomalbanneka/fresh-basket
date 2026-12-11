import { seedRecents } from "@/data/search";
import { pauseShopSync } from "@/hooks/useShopSync";
import { queryClient } from "@/lib/queryClient";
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
    orders: [],
  });

// Returns true once the saved session (if any) has been looked up.
export function useAuthSession() {
  const setUser = useAppStore((s) => s.setUser);
  const [ready, setReady] = useState(false);

  const resetShopData = () => {
    pauseShopSync();
    useShopStore.setState({
      cart: {},
      favourites: [],
      promo: null,
      recentSearches: seedRecents,
      orders: [],
    });
  };

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setUser(data.session ? toAppUser(data.session.user) : null);
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session ? toAppUser(session.user) : null);
      if (event === "SIGNED_OUT") {
        resetShopData();
        queryClient.removeQueries({ queryKey: ["addresses"] });
      }
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [setUser]);

  return ready;
}
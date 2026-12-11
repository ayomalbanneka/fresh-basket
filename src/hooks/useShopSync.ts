import { fetchOrders } from "@/services/orders";
import {
    addFavourite,
    fetchCart,
    fetchFavourites,
    removeFavourite,
    setCartQuantity,
} from "@/services/shop";
import { useAppStore } from "@/store/useAppStore";
import { useShopStore } from "@/store/useShopStore";
import { useEffect } from "react";

let paused = true;
let chain: Promise<unknown> = Promise.resolve();

const enqueue = (job: () => Promise<void>) => {
    chain = chain.then(job).catch((e) => console.warn("Sync failed", e));
};

export const pauseShopSync = () => {
    paused = true;
};

export function useShopSync() {
    const userId = useAppStore((s) => s.user?.id);

    useEffect(() => {
        paused = true;
        if (!userId) return;

        let cancelled = false;

        (async () => {
            try {
                const [favourites, cart, orders] = await Promise.all([
                    fetchFavourites(),
                    fetchCart(),
                    fetchOrders(),
                ]);
                if (cancelled) return;
                useShopStore.setState({ favourites, cart, orders });
                paused = false;
            } catch (e) {
                console.warn("Could not load saved data", e);
            }
        })();

        const unsubscribe = useShopStore.subscribe((state, prev) => {
            if (paused) return;

            if (state.favourites !== prev.favourites) {
                const before = new Set(prev.favourites);
                const after = new Set(state.favourites);
                for (const id of after) {
                    if (!before.has(id)) enqueue(() => addFavourite(id));
                }
                for (const id of before) {
                    if (!after.has(id)) enqueue(() => removeFavourite(id));
                }
            }

            if (state.cart !== prev.cart) {
                const ids = new Set([
                    ...Object.keys(prev.cart),
                    ...Object.keys(state.cart),
                ]);
                for (const id of ids) {
                    const was = prev.cart[id] ?? 0;
                    const now = state.cart[id] ?? 0;
                    if (was !== now) enqueue(() => setCartQuantity(id, now));
                }
            }
        });

        return () => {
            cancelled = true;
            paused = true;
            unsubscribe();
        };
    }, [userId]);
}

export const flushShopSync = () => chain;
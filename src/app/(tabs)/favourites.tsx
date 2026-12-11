import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import ProductGrid from "@/components/ProductGrid";
import TitleBar from "@/components/TitleBar";
import Toast from "@/components/Toast";
import { type Product } from "@/data/products";
import { useProductLookup } from "@/hooks/useProducts";
import { useShopStore } from "@/store/useShopStore";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Removed = { id: string; index: number; name: string };

export default function Favourites() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

    const productById = useProductLookup();

  const favouriteIds = useShopStore((s) => s.favourites);
  const toggleFavourite = useShopStore((s) => s.toggleFavourite);
  const restoreFavourite = useShopStore((s) => s.restoreFavourite);

  const [removed, setRemoved] = useState<Removed | null>(null);

  useEffect(() => {
    if (!removed) return;
    const timer = setTimeout(() => setRemoved(null), 4000);
    return () => clearTimeout(timer);
  }, [removed]);

  const items = favouriteIds
    .map((id) => productById(id))
    .filter((p): p is Product => p !== undefined);

  const remove = (p: Product) => {
    setRemoved({ id: p.id, index: favouriteIds.indexOf(p.id), name: p.name });
    toggleFavourite(p.id);
  };

  const undo = () => {
    if (removed) restoreFavourite(removed.id, removed.index);
    setRemoved(null);
  };

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TitleBar
        title="Favourites"
        right={
          items.length > 0 ? (
            <AppText variant="bodyStrong" tone="brand">
              {items.length} {items.length === 1 ? "item" : "items"}
            </AppText>
          ) : null
        }
      />

      {items.length > 0 ? (
        <ScrollView contentContainerClassName="px-4 pb-24 pt-2">
          <ProductGrid items={items} onToggleFavourite={remove} />
        </ScrollView>
      ) : (
        <EmptyState
          icon="heart"
          tone="accent"
          title="No favourites yet"
          description="Tap the heart on any product to save it here."
          actionLabel="Explore products"
          actionVariant="secondary"
          onAction={() => router.navigate("/")}
        />
      )}

      {removed ? (
        <Toast
          message={`${removed.name} removed from favourites`}
          actionLabel="Undo"
          onAction={undo}
          className="absolute bottom-3 left-4 right-4"
        />
      ) : null}
    </View>
  );
}
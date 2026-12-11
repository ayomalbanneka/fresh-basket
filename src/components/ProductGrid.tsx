import ProductTile from "@/components/ProductTile";
import type { Product } from "@/data/products";
import { View, useWindowDimensions } from "react-native";

type Props = {
  items: Product[];
  onToggleFavourite?: (product: Product) => void;
};

export default function ProductGrid({ items, onToggleFavourite }: Props) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 32 - 12) / 2; // 16px margins, 12px gap

  return (
    <View className="flex-row flex-wrap gap-3">
      {items.map((p) => (
        <View key={p.id} style={{ width: cardWidth }}>
          <ProductTile
            product={p}
            onToggleFavourite={
              onToggleFavourite ? () => onToggleFavourite(p) : undefined
            }
          />
        </View>
      ))}
    </View>
  );
}
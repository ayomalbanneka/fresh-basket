import { art } from "@/data/art";
import type { Product } from "@/data/products";
import { useShopStore } from "@/store/useShopStore";
import { formatPrice } from "@/utils/format";
import { useRouter } from "expo-router";
import { Image } from "react-native";
import ProductCard from "./ProductCard";

type Props = {
  product: Product;
  className?: string;
  onToggleFavourite?: () => void;
};

export default function ProductTile({ product, className, onToggleFavourite }: Props) {
  const router = useRouter();

  const quantity = useShopStore((s) => s.cart[product.id] ?? 0);
  const favourite = useShopStore((s) => s.favourites.includes(product.id));
  const increase = useShopStore((s) => s.increase);
  const decrease = useShopStore((s) => s.decrease);
  const remove = useShopStore((s) => s.remove);
  const toggleFavourite = useShopStore((s) => s.toggleFavourite);

  const cart = !product.inStock
    ? "unavailable"
    : quantity > 0
      ? "added"
      : "add";

  return (
    <ProductCard
      className={className}
      onPress={() =>
        router.push({ pathname: "/product/[id]", params: { id: product.id } })
      }
      name={product.name}
      unit={product.unit}
      price={formatPrice(product.price)}
      art={
        <Image
          source={art[product.art]}
          className="h-24 w-24"
          resizeMode="contain"
        />
      }
      cart={cart}
      quantity={quantity}
      favourite={favourite}
      onToggleFavourite={onToggleFavourite ?? (() => toggleFavourite(product.id))}
      onAdd={() => increase(product.id)}
      onIncrease={() => increase(product.id)}
      onDecrease={() => decrease(product.id)}
      onRemove={() => remove(product.id)}
    />
  );
}
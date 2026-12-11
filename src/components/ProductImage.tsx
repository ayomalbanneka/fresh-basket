import { art } from "@/data/art";
import type { Product } from "@/data/products";
import { Image } from "expo-image";

type Props = {
  product: Pick<Product, "art" | "image">;
  size: number;
};

export default function ProductImage({ product, size }: Props) {
  const source = product.image
    ? { uri: product.image }
    : product.art
      ? art[product.art]
      : undefined;

  return (
    <Image
      source={source}
      style={{ width: size, height: size }}
      contentFit="contain"
      transition={200}
      cachePolicy="memory-disk"
    />
  );
}
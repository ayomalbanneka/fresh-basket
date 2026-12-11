import AppText from "@/components/AppText";
import Button from "@/components/Button";
import CategoryChip from "@/components/CategoryChip";
import FavouriteButton from "@/components/FavouriteButton";
import Icon from "@/components/Icon";
import IconButton from "@/components/IconButton";
import ProductImage from "@/components/ProductImage";
import QuantityStepper from "@/components/QuantityStepper";
import type { Product } from "@/data/products";
import { useProductLookup, useProducts } from "@/hooks/useProducts";
import { useShopStore } from "@/store/useShopStore";
import { colors } from "@/theme/colors";
import { formatPrice } from "@/utils/format";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StarSolid } from "iconoir-react-native";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function DetailBody({ product }: { product: Product }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const sizes = product.sizes ?? [];

  const favourite = useShopStore((s) => s.favourites.includes(product.id));
  const toggleFavourite = useShopStore((s) => s.toggleFavourite);
  const addMany = useShopStore((s) => s.addMany);

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState(
    sizes.includes(product.unit) ? product.unit : sizes[0],
  );
  const [added, setAdded] = useState(false);

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/");

  const onAdd = () => {
    addMany(product.id, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const label = !product.inStock
    ? "Out of stock"
    : added
      ? "Added to cart"
      : `Add to cart · ${formatPrice(product.price * quantity)}`;

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <ScrollView className="flex-1" contentContainerClassName="pb-6">
        <View className="h-[300px] bg-subtle">
          <View className="h-[56px] flex-row items-center justify-between px-4">
            <IconButton icon="chevLeft" label="Go back" onPress={goBack} />
            <FavouriteButton
              selected={favourite}
              onPress={() => toggleFavourite(product.id)}
            />
          </View>
          <View className="flex-1 items-center justify-center">
            <ProductImage product={product} size={184} />
          </View>
        </View>

        <View className="gap-4 px-4 pt-6">
          <View className="flex-row items-start justify-between gap-3">
            <AppText variant="h1" className="flex-1">
              {product.name}
            </AppText>
            <AppText variant="h1" className="shrink-0">
              {formatPrice(product.price)}
            </AppText>
          </View>

          {product.rating !== undefined ? (
            <View className="flex-row items-center gap-2">
              <StarSolid width={16} height={16} color={colors.warning} />
              <AppText tone="secondary">
                {product.rating.toFixed(1)} ({product.reviews ?? 0} reviews)
                {product.tags?.length ? ` · ${product.tags.join(" · ")}` : ""}
              </AppText>
            </View>
          ) : null}

          {sizes.length > 0 ? (
            <View className="gap-2">
              <AppText variant="bodyStrong">Size</AppText>
              <View className="flex-row flex-wrap gap-2">
                {sizes.map((s) => (
                  <CategoryChip
                    key={s}
                    label={s}
                    selected={s === size}
                    onPress={() => setSize(s)}
                  />
                ))}
              </View>
            </View>
          ) : null}

          {product.description ? (
            <AppText tone="secondary">{product.description}</AppText>
          ) : null}

          <View className="h-[44px] flex-row items-center gap-2 rounded-md bg-brand-tint px-3">
            <Icon name="truck" size={20} color={colors.brandDark} />
            <AppText variant="bodyStrong" tone="brand">
              Delivered today, 6:00 to 8:00 PM
            </AppText>
          </View>
        </View>
      </ScrollView>

      <View
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="flex-row items-center gap-3 border-t border-line bg-canvas px-4 pt-4"
      >
        <QuantityStepper
          quantity={quantity}
          removeAtOne={false}
          onIncrease={() => setQuantity((q) => q + 1)}
          onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
        />
        <Button
          label={label}
          onPress={onAdd}
          disabled={!product.inStock}
          className="flex-1"
        />
      </View>
    </View>
  );
}

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isPending } = useProducts();
  const productById = useProductLookup();
  const product = productById(id);

  if (isPending) return <View className="flex-1 bg-canvas" />;

  if (!product) {
    return (
      <View className="flex-1 items-center justify-center bg-canvas">
        <AppText tone="secondary">Product not found.</AppText>
      </View>
    );
  }

  return <DetailBody product={product} />;
}
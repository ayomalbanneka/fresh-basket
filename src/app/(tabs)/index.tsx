import AppText from "@/components/AppText";
import CategoryChip from "@/components/CategoryChip";
import LocationBar from "@/components/LocationBar";
import ProductGrid from "@/components/ProductGrid";
import ProductTile from "@/components/ProductTile";
import PromoBanner from "@/components/PromoBanner";
import SearchBar from "@/components/SearchBar";
import SectionHeader from "@/components/SectionHeader";
import { categories, Category, groupOf } from "@/data/products";
import { useAddresses } from "@/hooks/useAddresses";
import { useCatalog } from "@/hooks/useProducts";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Home() {
  const products = useCatalog();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<Category>("Fruit");

  const { data: addresses } = useAddresses();
  const current = addresses?.find((a) => a.isDefault) ?? addresses?.[0];

  const featured = products.filter((p) => p.category === category);
  const recommended = products.filter((p) => p.category !== category);

  return (
    <ScrollView
      className="flex-1 bg-canvas"
      contentContainerClassName="gap-4 px-4 pb-6"
      contentContainerStyle={{ paddingTop: insets.top }}
    >
      <LocationBar
        address={current ? `${current.label} · ${current.line}` : "Add an address"}
        onPressAddress={() => router.push("/addresses")}
      />
      <SearchBar onPress={() => router.push("/search")} />
      <PromoBanner headline="Free delivery on your first order" code="FRESH10" />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="-mx-4"
        contentContainerClassName="gap-2 px-4"
      >
        {categories.map((c) => (
          <CategoryChip
            key={c}
            label={c}
            selected={c === category}
            onPress={() => setCategory(c)}
          />
        ))}
      </ScrollView>

      <SectionHeader
        title="Featured"
        onSeeAll={() =>
          router.push({ pathname: "/products", params: { group: groupOf(category).id } })
        }
      />
      {featured.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="-mx-4"
          contentContainerClassName="gap-3 px-4"
        >
          {featured.map((p) => (
            <View key={p.id} className="w-[173px]">
              <ProductTile product={p} />
            </View>
          ))}
        </ScrollView>
      ) : (
        <AppText tone="secondary">Nothing in {category} yet.</AppText>
      )}

      <SectionHeader title="Recommended" />
      <ProductGrid items={recommended} />
    </ScrollView>
  );
}
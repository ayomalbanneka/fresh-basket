import AppText from "@/components/AppText";
import CategoryChip from "@/components/CategoryChip";
import IconButton from "@/components/IconButton";
import NoConnection from "@/components/NoConnection";
import ProductGrid from "@/components/ProductGrid";
import ResultBar from "@/components/ResultBar";
import { ListingSkeleton } from "@/components/Skeleton";
import TopBar from "@/components/TopBar";
import { groupById, groups } from "@/data/products";
import { useCatalog } from "@/hooks/useProducts";
import { sortKeys, sortLabels, sortProducts, type SortKey } from "@/utils/sort";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProductListing() {
    const loading = false; // later: the products query's isLoading
    const failed = false; // later: the products query's error

    const products = useCatalog();

    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { group: groupParam } = useLocalSearchParams<{ group?: string }>();
    const group = groupById(groupParam) ?? groups[0];

    const [filter, setFilter] = useState("All");
    const [sort, setSort] = useState<SortKey>("popular");

    const chips = ["All", ...group.categories, "Organic"];

    const items = sortProducts(
        products
            .filter((p) => group.categories.includes(p.category))
            .filter((p) =>
                filter === "All" ? true : filter === "Organic" ? p.organic : p.category === filter,
            ),
        sort,
    );

    // Cycles through the four options. A proper picker comes later.
    const nextSort = () =>
        setSort(sortKeys[(sortKeys.indexOf(sort) + 1) % sortKeys.length]);

    return (
        <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
            <TopBar
                title={group.title}
                onBack={() => (router.canGoBack() ? router.back() : router.replace("/"))}
                right={<IconButton icon="sliders" label="Filters" />}
            />

            {loading ? (
                <NoConnection onRetry={() => { }} />
            ) : loading ? (
                <ListingSkeleton />
            ) : (
                <ScrollView
                    contentContainerClassName="gap-4 px-4 pt-2"
                    contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
                >
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        className="-mx-4"
                        contentContainerClassName="gap-2 px-4"
                    >
                        {chips.map((c) => (
                            <CategoryChip
                                key={c}
                                label={c}
                                selected={c === filter}
                                onPress={() => setFilter(c)}
                            />
                        ))}
                    </ScrollView>

                    <ResultBar
                        count={items.length}
                        sortLabel={sortLabels[sort]}
                        onPressSort={nextSort}
                    />

                    {items.length > 0 ? (
                        <ProductGrid items={items} />
                    ) : (
                        <AppText tone="secondary">Nothing here yet.</AppText>
                    )}
                </ScrollView>
            )}

        </View>
    );
}
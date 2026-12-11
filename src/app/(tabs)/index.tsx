import ProductTile from "@/components/ProductTile";
import { products } from "@/data/products";
import { ScrollView, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Home() {
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();
    const cardWidth = (width - 32 - 12) / 2; // 16px margins, 12px gap

    return (
        <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
            <ScrollView contentContainerClassName="flex-row flex-wrap gap-3 p-4">
                {products.map((p) => (
                    <View key={p.id} style={{ width: cardWidth }}>
                        <ProductTile product={p} />
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}
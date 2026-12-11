import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import StatusPill from "@/components/StatusPills";
import { art } from "@/data/art";
import { statusLabels, type Order } from "@/data/orders";
import { productById } from "@/data/products";
import { colors } from "@/theme/colors";
import { formatDate, formatPrice } from "@/utils/format";
import { Image, Pressable, View } from "react-native";

type Props = { order: Order; onPress?: () => void };

export default function OrderCard({ order, onPress }: Props) {
    const thumbs = order.lines.slice(0, 3);

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`Order ${order.id}, ${statusLabels[order.status]}, total ${formatPrice(order.total)}`}
            className="gap-3 rounded-lg border border-line bg-canvas p-4 active:bg-subtle"
        >
            <View className="gap-0.5">
                <View className="h-6 flex-row items-center justify-between">
                    <AppText variant="button">Order #{order.id}</AppText>
                    <StatusPill status={order.status} />
                </View>
                <AppText variant="caption" tone="secondary">
                    Placed on {formatDate(order.placedAt)} · {order.itemCount}{" "}
                    {order.itemCount === 1 ? "item" : "items"}
                </AppText>
            </View>

            <View className="h-px bg-line" />

            <View className="flex-row items-center">
                <View className="flex-1 flex-row gap-2">
                    {thumbs.map((l) => {
                        const product = productById(l.productId);
                        if (!product) return null;
                        return (
                            <View
                                key={l.productId}
                                className="h-[44px] w-[44px] items-center justify-center rounded-md bg-subtle"
                            >
                                <Image
                                    source={art[product.art]}
                                    className="h-8 w-8"
                                    resizeMode="contain"
                                />
                            </View>
                        );
                    })}
                </View>

                <View className="items-end">
                    <AppText variant="caption" tone="secondary">
                        Total
                    </AppText>
                    <AppText variant="h3">{formatPrice(order.total)}</AppText>
                </View>

                <View className="pl-3">
                    <Icon name="chevRight" size={18} color={colors.inkSecondary} />
                </View>
            </View>
        </Pressable>
    );
}
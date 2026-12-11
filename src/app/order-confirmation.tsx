import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { Row } from "@/components/PriceSummary";
import { useShopStore } from "@/store/useShopStore";
import { colors } from "@/theme/colors";
import { formatPrice } from "@/utils/format";
import { useLocalSearchParams, useRouter } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function OrderConfirmation() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const order = useShopStore((s) => s.orders.find((o) => o.id === id));

    return (
        <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
            {order ? (
                <View className="flex-1 items-center justify-center gap-4 px-6">
                    <View className="h-[128px] w-[128px] items-center justify-center rounded-full bg-brand-tint">
                        <View className="h-[80px] w-[80px] items-center justify-center rounded-full bg-brand">
                            <Icon name="check" size={44} color={colors.white} strokeWidth={2} />
                        </View>
                    </View>

                    <AppText variant="h1">Order placed!</AppText>
                    <AppText variant="bodyLg" tone="secondary" className="text-center">
                        Order #{order.id} is being packed. Estimated delivery {order.eta}.
                    </AppText>

                    <View className="w-full gap-2 rounded-lg bg-subtle p-4">
                        <Row label="Items" value={String(order.itemCount)} />
                        <Row label="Payment" value={order.payment} />
                        <Row label="Total" value={formatPrice(order.total)} />
                    </View>
                </View>
            ) : (
                <View className="flex-1 items-center justify-center">
                    <AppText tone="secondary">Order not found.</AppText>
                </View>
            )}

            <View
                style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}
                className="gap-2 px-4"
            >
                <Button label="Track order"
                    onPress={() => router.replace({ pathname: "/order/[id]", params: { id } })}
                />
                <Button
                    label="Continue shopping"
                    variant="ghost"
                    onPress={() => router.navigate("/")}
                />
            </View>
        </View>
    );
}
import AppText from "@/components/AppText";
import BottomBar from "@/components/BottomBar";
import Button from "@/components/Button";
import CategoryChip from "@/components/CategoryChip";
import Icon from "@/components/Icon";
import PaymentOption from "@/components/PaymentOption";
import { Row } from "@/components/PriceSummary";
import TopBar from "@/components/TopBar";
import { deliveryAddress, payments, slots } from "@/data/checkout";
import { useCartSummary } from "@/hooks/useCartSummary";
import { useShopStore } from "@/store/useShopStore";
import { colors } from "@/theme/colors";
import { formatPrice } from "@/utils/format";
import { useRouter } from "expo-router";
import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-2">
            <AppText variant="h3">{title}</AppText>
            {children}
        </View>
    );
}

export default function Checkout() {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    const placeOrder = useShopStore((s) => s.placeOrder);
    const orderCount = useShopStore((s) => s.orders.length);
    const { lines, count, subtotal, delivery, discount, total, promo } =
        useCartSummary();

    const [slotId, setSlotId] = useState<string>(slots[0].id);
    const [paymentId, setPaymentId] = useState<string>(payments[0].id);

    const slot = slots.find((s) => s.id === slotId) ?? slots[0];
    const payment = payments.find((p) => p.id === paymentId) ?? payments[0];
    const orders = useShopStore((s) => s.orders);

    const onPlaceOrder = () => {
        const id = `FB-${Math.max(20418, ...orders.map((o) => Number(o.id.replace("FB-", "")))) + 1
            }`;

        const now = Date.now();

        placeOrder({
            id,
            status: "placed",
            lines: lines.map(({ product, quantity }) => ({
                productId: product.id,
                name: product.name,
                unit: product.unit,
                price: product.price,
                quantity,
                art: product.art,
                image: product.image,
            })),
            itemCount: count,
            subtotal,
            delivery,
            discount,
            promoCode: promo,
            total,
            payment: payment.title,
            slot: slot.label,
            eta: slot.eta,
            address: deliveryAddress.line,
            placedAt: now,
            history: { placed: now },
        });

        router.replace({ pathname: "/order-confirmation", params: { id } });
    };

    return (
        <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
            <TopBar
                title="Checkout"
                onBack={() => (router.canGoBack() ? router.back() : router.replace("/"))}
            />

            <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-2">
                <Section title="Delivery address">
                    <View className="h-[78px] flex-row items-center gap-3 rounded-lg border border-line bg-canvas px-4">
                        <View className="h-[44px] w-[44px] items-center justify-center rounded-md bg-brand-tint">
                            <Icon name="pin" size={22} color={colors.brandDark} />
                        </View>
                        <View className="flex-1">
                            <AppText variant="bodyStrong">{deliveryAddress.label}</AppText>
                            <AppText tone="secondary" numberOfLines={1}>
                                {deliveryAddress.line}
                            </AppText>
                        </View>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel="Change delivery address"
                            className="h-[44px] justify-center pl-2"
                        >
                            <AppText variant="bodyStrong" tone="brand">
                                Change
                            </AppText>
                        </Pressable>
                    </View>
                </Section>

                <Section title="Delivery time">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        className="-mx-4"
                        contentContainerClassName="gap-2 px-4"
                    >
                        {slots.map((s) => (
                            <CategoryChip
                                key={s.id}
                                label={s.label}
                                selected={s.id === slotId}
                                onPress={() => setSlotId(s.id)}
                            />
                        ))}
                    </ScrollView>
                </Section>

                <Section title="Payment">
                    <View className="gap-2">
                        {payments.map((p) => (
                            <PaymentOption
                                key={p.id}
                                icon={p.icon}
                                title={p.title}
                                subtitle={p.subtitle}
                                selected={p.id === paymentId}
                                onPress={() => setPaymentId(p.id)}
                            />
                        ))}
                    </View>
                </Section>

                <Section title="Order review">
                    <View className="gap-2">
                        <Row label={`Items (${count})`} value={formatPrice(subtotal)} />
                        <Row label="Delivery" value={formatPrice(delivery)} />
                        {promo ? (
                            <Row
                                label={`Promo ${promo}`}
                                value={`-${formatPrice(discount)}`}
                                positive
                            />
                        ) : null}
                    </View>
                </Section>
            </ScrollView>

            <BottomBar>
                <View>
                    <AppText variant="caption" tone="secondary">
                        Total
                    </AppText>
                    <AppText variant="h2">{formatPrice(total)}</AppText>
                </View>
                <Button
                    label="Place order"
                    onPress={onPlaceOrder}
                    disabled={lines.length === 0}
                    className="flex-1"
                />
            </BottomBar>
        </View>
    );
}
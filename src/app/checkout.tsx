import AppText from "@/components/AppText";
import BottomBar from "@/components/BottomBar";
import Button from "@/components/Button";
import CategoryChip from "@/components/CategoryChip";
import Icon from "@/components/Icon";
import PaymentOption from "@/components/PaymentOption";
import { Row } from "@/components/PriceSummary";
import TopBar from "@/components/TopBar";
import { payments, slots } from "@/data/checkout";
import { useAddresses } from "@/hooks/useAddresses";
import { useCartSummary } from "@/hooks/useCartSummary";
import { flushShopSync } from "@/hooks/useShopSync";
import { fetchOrder, orderErrorMessage, placeOrderRemote } from "@/services/orders";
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
    const { lines, count, subtotal, delivery, discount, total, promo } =
        useCartSummary();

    const [slotId, setSlotId] = useState<string>(slots[0].id);
    const [paymentId, setPaymentId] = useState<string>(payments[0].id);
    const [placing, setPlacing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { data: addresses = [] } = useAddresses();
    const [addressId, setAddressId] = useState<string | null>(null);
    const [changing, setChanging] = useState(false);
    const address =
        addresses.find((a) => a.id === addressId) ??
        addresses.find((a) => a.isDefault) ??
        addresses[0];

    const slot = slots.find((s) => s.id === slotId) ?? slots[0];
    const payment = payments.find((p) => p.id === paymentId) ?? payments[0];


    const onPlaceOrder = async () => {
        if (placing || !address) return;
        setPlacing(true);
        setError(null);
        try {
            await flushShopSync();
            const id = await placeOrderRemote({
                slot: slot.label,
                eta: slot.eta,
                payment: payment.title,
                address: address.line,
                promo,
            });
            const order = await fetchOrder(id);
            placeOrder(order);
            router.replace({ pathname: "/order-confirmation", params: { id } });
        } catch (e) {
            setError(orderErrorMessage(e));
            setPlacing(false);
        }
    };

    return (
        <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
            <TopBar
                title="Checkout"
                onBack={() => (router.canGoBack() ? router.back() : router.replace("/"))}
            />

            <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-2">
                <Section title="Delivery address">
                    {address ? (
                        <View className="h-[78px] flex-row items-center gap-3 rounded-lg border border-line bg-canvas px-4">
                            <View className="h-[44px] w-[44px] items-center justify-center rounded-md bg-brand-tint">
                                <Icon name="pin" size={22} color={colors.brandDark} />
                            </View>
                            <View className="flex-1">
                                <AppText variant="bodyStrong">{address.label}</AppText>
                                <AppText tone="secondary" numberOfLines={1}>
                                    {address.line}
                                </AppText>
                            </View>
                            <Pressable
                                onPress={() => setChanging((c) => !c)}
                                accessibilityRole="button"
                                accessibilityLabel="Change delivery address"
                                className="h-[44px] justify-center pl-2"
                            >
                                <AppText variant="bodyStrong" tone="brand">
                                    {changing ? "Done" : "Change"}
                                </AppText>
                            </Pressable>
                        </View>
                    ) : (
                        <Pressable
                            onPress={() =>
                                router.push({ pathname: "/address/[id]", params: { id: "new" } })
                            }
                            accessibilityRole="button"
                            className="h-[78px] flex-row items-center gap-3 rounded-lg border border-dashed border-brand bg-brand-tint px-4"
                        >
                            <Icon name="plus" size={22} color={colors.brandDark} />
                            <AppText variant="bodyStrong" tone="brand">
                                Add a delivery address
                            </AppText>
                        </Pressable>
                    )}

                    {changing ? (
                        <View className="gap-2">
                            {addresses.map((a) => (
                                <PaymentOption
                                    key={a.id}
                                    icon="pin"
                                    title={a.label}
                                    subtitle={a.line}
                                    selected={a.id === address?.id}
                                    onPress={() => {
                                        setAddressId(a.id);
                                        setChanging(false);
                                    }}
                                />
                            ))}
                            <Button
                                label="Manage addresses"
                                variant="ghost"
                                onPress={() => router.push("/addresses")}
                            />
                        </View>
                    ) : null}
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
                {error ? <AppText tone="danger">{error}</AppText> : null}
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
                    loading={placing}
                    disabled={lines.length === 0 || placing}
                    className="flex-1"
                />
            </BottomBar>
        </View>
    );
}
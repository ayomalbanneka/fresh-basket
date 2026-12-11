import AppText from "@/components/AppText";
import Button from "@/components/Button";
import CartItem from "@/components/CartItem";
import EmptyState from "@/components/EmptyState";
import PriceSummary from "@/components/PriceSummary";
import PromoField from "@/components/PromoField";
import TitleBar from "@/components/TitleBar";
import Toast from "@/components/Toast";
import { useCartSummary } from "@/hooks/useCartSummary";
import { useShopStore } from "@/store/useShopStore";
import { formatPrice } from "@/utils/format";
import { promoCodes } from "@/utils/pricing";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ToastState = { message: string; undo: () => void };

export default function Cart() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const cart = useShopStore((s) => s.cart);
  const increase = useShopStore((s) => s.increase);
  const decrease = useShopStore((s) => s.decrease);
  const remove = useShopStore((s) => s.remove);
  const setCart = useShopStore((s) => s.setCart);
  const restoreLine = useShopStore((s) => s.restoreLine);
  const setPromo = useShopStore((s) => s.setPromo);

  const { lines, subtotal, delivery, discount, total, promo } = useCartSummary();

  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const applyPromo = (code: string) => {
    if (!promoCodes.has(code)) return false;
    setPromo(code);
    return true;
  };

  const removeLine = (id: string, name: string) => {
    const index = Object.keys(cart).indexOf(id);
    const qty = cart[id];
    remove(id);
    setToast({
      message: `${name} removed`,
      undo: () => restoreLine(id, qty, index),
    });
  };

  const clearAll = () => {
    const snapshot = cart;
    setCart({});
    setToast({ message: "Cart cleared", undo: () => setCart(snapshot) });
  };

  const undo = () => {
    toast?.undo();
    setToast(null);
  };

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TitleBar
        title="Cart"
        right={
          lines.length > 0 ? (
            <Pressable
              onPress={clearAll}
              accessibilityRole="button"
              className="h-[44px] justify-center pl-2"
            >
              <AppText variant="bodyStrong" tone="brand">
                Clear all
              </AppText>
            </Pressable>
          ) : null
        }
      />

      {lines.length > 0 ? (
        <ScrollView contentContainerClassName="gap-4 px-4 pb-24 pt-2">
          <View className="gap-3">
            {lines.map(({ product, quantity }) => (
              <CartItem
                key={product.id}
                product={product}
                quantity={quantity}
                onIncrease={() => increase(product.id)}
                onDecrease={() => decrease(product.id)}
                onRemove={() => removeLine(product.id, product.name)}
              />
            ))}
          </View>

          <PromoField
            appliedCode={promo}
            onApply={applyPromo}
            onClear={() => setPromo(null)}
          />

          <PriceSummary
            subtotal={subtotal}
            delivery={delivery}
            discount={discount}
            promoCode={promo}
            total={total}
          />

          <Button label={`Checkout · ${formatPrice(total)}`}
            onPress={() => router.push("/checkout")}
          />
        </ScrollView>
      ) : (
        <EmptyState
          icon="bag"
          tone="brand"
          title="Your cart is empty"
          description="Browse fresh produce and add your favourites."
          actionLabel="Start shopping"
          onAction={() => router.navigate("/")}
        />
      )}

      {toast ? (
        <Toast
          message={toast.message}
          actionLabel="Undo"
          onAction={undo}
          className="absolute bottom-3 left-4 right-4"
        />
      ) : null}
    </View>
  );
}
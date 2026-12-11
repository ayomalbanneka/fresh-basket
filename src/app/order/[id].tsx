import AppText from "@/components/AppText";
import BottomBar from "@/components/BottomBar";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import ProductImage from "@/components/ProductImage";
import TimelineStep, { type StepState } from "@/components/TimeStep";
import TopBar from "@/components/TopBar";
import { statusFlow, statusLabels, type Order } from "@/data/orders";
import { advanceOrderRemote, fetchOrder } from "@/services/orders";
import { useShopStore } from "@/store/useShopStore";
import { colors } from "@/theme/colors";
import { formatPrice, formatStamp } from "@/utils/format";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Step = { key: string; label: string; caption: string; state: StepState };

function buildSteps(order: Order, window: string): Step[] {
  if (order.status === "cancelled") {
    return [
      {
        key: "placed",
        label: statusLabels.placed,
        caption: formatStamp(order.history.placed),
        state: "done",
      },
      {
        key: "cancelled",
        label: statusLabels.cancelled,
        caption: formatStamp(order.history.cancelled),
        state: "cancelled",
      },
    ];
  }

  const reached = statusFlow.indexOf(order.status);

  return statusFlow.map((s, i) => {
    const state: StepState =
      order.status === "delivered" || i < reached
        ? "done"
        : i === reached
          ? "current"
          : "upcoming";
    const stamp = order.history[s];
    const caption = stamp
      ? formatStamp(stamp)
      : s === "delivered"
        ? `Expected ${window}`
        : "Pending";
    return { key: s, label: statusLabels[s], caption, state };
  });
}

function etaCard(order: Order, window: string, day: string) {
  if (order.status === "delivered") {
    return {
      title: "Delivered",
      detail: `${formatStamp(order.history.delivered)} · ${order.address}`,
    };
  }
  if (order.status === "cancelled") {
    return {
      title: "Order cancelled",
      detail: `Cancelled ${formatStamp(order.history.cancelled)}`,
    };
  }
  return {
    title: `Arriving ${day}`,
    detail: `${window} · ${order.address}`,
  };
}

function DetailBody({ order }: { order: Order }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // order.eta looks like "today, 6:00 to 8:00 PM" (set in data/checkout.ts)
  const [day, window] = order.eta.split(", ");
  const steps = buildSteps(order, window);
  const eta = etaCard(order, window, day);
  const canAdvance = order.status !== "delivered" && order.status !== "cancelled";

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TopBar
        title={`Order #${order.id}`}
        onBack={() =>
          router.canGoBack() ? router.back() : router.replace("/orders")
        }
      />

      <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-2">
        <View className="flex-row items-center gap-3 rounded-lg bg-brand-tint p-4">
          <View className="h-[44px] w-[44px] items-center justify-center rounded-full bg-canvas">
            <Icon name="truck" size={22} color={colors.brandDark} />
          </View>
          <View className="flex-1">
            <AppText variant="bodyStrong" tone="brand">
              {eta.title}
            </AppText>
            <AppText tone="secondary" numberOfLines={1}>
              {eta.detail}
            </AppText>
          </View>
        </View>

        <View className="gap-2">
          <AppText variant="h3">Order status</AppText>
          <View>
            {steps.map((s, i) => (
              <TimelineStep
                key={s.key}
                label={s.label}
                caption={s.caption}
                state={s.state}
                last={i === steps.length - 1}
              />
            ))}
          </View>
        </View>

        <View className="flex-row items-center justify-between rounded-lg border border-line bg-canvas p-4">
          <View className="flex-row gap-2">
            {order.lines.slice(0, 3).map((l) => (
              <View
                key={l.productId}
                className="h-[44px] w-[44px] items-center justify-center rounded-md bg-subtle"
              >
                <ProductImage product={l} size={32} />
              </View>
            ))}
          </View>
          <View className="items-end">
            <AppText variant="caption" tone="secondary">
              {order.itemCount} {order.itemCount === 1 ? "item" : "items"} ·{" "}
              {order.payment}
            </AppText>
            <AppText variant="h3">{formatPrice(order.total)}</AppText>
          </View>
        </View>

        {__DEV__ && canAdvance ? (
          <Button
            label="Advance status (dev only)"
            variant="ghost"
            onPress={async () => {
              await advanceOrderRemote(order.id);
              const fresh = await fetchOrder(order.id);
              useShopStore.setState((s) => ({
                orders: s.orders.map((o) => (o.id === fresh.id ? fresh : o)),
              }));
            }}
          />
        ) : null}
      </ScrollView>

      <BottomBar>
        <Button
          label="Need help with this order?"
          variant="secondary"
          className="flex-1"
        />
      </BottomBar>
    </View>
  );
}

export default function OrderDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useShopStore((s) => s.orders.find((o) => o.id === id));

  if (!order) {
    return (
      <View className="flex-1 items-center justify-center bg-canvas">
        <AppText tone="secondary">Order not found.</AppText>
      </View>
    );
  }

  return <DetailBody order={order} />;
}
import AppText from "@/components/AppText";
import CategoryChip from "@/components/CategoryChip";
import EmptyState from "@/components/EmptyState";
import OrderCard from "@/components/OrderCard";
import TitleBar from "@/components/TitleBar";
import { activeStatuses } from "@/data/orders";
import { useShopStore } from "@/store/useShopStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const filters = ["All", "Active", "Delivered"] as const;
type Filter = (typeof filters)[number];

export default function Orders() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const orders = useShopStore((s) => s.orders);
  const [filter, setFilter] = useState<Filter>("All");

  const shown = orders.filter((o) =>
    filter === "All"
      ? true
      : filter === "Active"
        ? activeStatuses.includes(o.status)
        : o.status === "delivered",
  );

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TitleBar title="Orders" />

      {orders.length === 0 ? (
        <EmptyState
          icon="receipt"
          tone="brand"
          title="No orders yet"
          description="Your orders and their delivery status will appear here."
          actionLabel="Place your first order"
          onAction={() => router.navigate("/")}
        />
      ) : (
        <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-2">
          <View className="flex-row gap-2">
            {filters.map((f) => (
              <CategoryChip
                key={f}
                label={f}
                selected={f === filter}
                onPress={() => setFilter(f)}
              />
            ))}
          </View>

          {shown.length > 0 ? (
            shown.map((o) => (

              <OrderCard
                key={o.id}
                order={o}
                onPress={() =>
                  router.push({ pathname: "/order/[id]", params: { id: o.id } })
                }
              />
            )
            )
          ) : (
            <AppText tone="secondary">No {filter.toLowerCase()} orders.</AppText>
          )}
        </ScrollView>
      )}
    </View>
  );
}
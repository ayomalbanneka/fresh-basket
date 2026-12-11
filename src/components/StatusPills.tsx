import AppText from "@/components/AppText";
import { statusLabels, type OrderStatus } from "@/data/orders";
import { View } from "react-native";

type Look = { box: string; dot: string; tone: "info" | "accent" | "brand" | "danger" };

const looks: Record<OrderStatus, Look> = {
  placed: { box: "bg-info-tint", dot: "bg-info", tone: "info" },
  packed: { box: "bg-info-tint", dot: "bg-info", tone: "info" },
  shipped: { box: "bg-info-tint", dot: "bg-info", tone: "info" },
  out_for_delivery: { box: "bg-accent-tint", dot: "bg-accent", tone: "accent" },
  delivered: { box: "bg-brand-tint", dot: "bg-brand", tone: "brand" },
  cancelled: { box: "bg-danger-tint", dot: "bg-danger", tone: "danger" },
};

export default function StatusPill({ status }: { status: OrderStatus }) {
  const look = looks[status];

  return (
    <View
      className={`h-6 flex-row items-center gap-1.5 rounded-full px-3 ${look.box}`}
    >
      <View className={`h-1.5 w-1.5 rounded-full ${look.dot}`} />
      <AppText variant="caption" tone={look.tone}>
        {statusLabels[status]}
      </AppText>
    </View>
  );
}
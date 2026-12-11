import AppText from "@/components/AppText";
import { formatPrice } from "@/utils/format";
import { View } from "react-native";

type Props = {
  subtotal: number;
  delivery: number;
  discount: number;
  promoCode: string | null;
  total: number;
};

export function Row({
  label,
  value,
  positive = false,
}: {
  label: string;
  value: string;
  positive?: boolean;
}) {
  return (
    <View className="flex-row items-center justify-between">
      <AppText tone="secondary">{label}</AppText>
      <AppText variant="bodyStrong" tone={positive ? "brand" : "primary"}>
        {value}
      </AppText>
    </View>
  );
}

export default function PriceSummary({
  subtotal,
  delivery,
  discount,
  promoCode,
  total,
}: Props) {
  return (
    <View className="gap-2">
      <Row label="Subtotal" value={formatPrice(subtotal)} />
      <Row label="Delivery" value={formatPrice(delivery)} />
      {promoCode ? (
        <Row
          label={`Promo ${promoCode}`}
          value={`-${formatPrice(discount)}`}
          positive
        />
      ) : null}
      <View className="h-px bg-line" />
      <View className="flex-row items-center justify-between">
        <AppText variant="h3">Total</AppText>
        <AppText variant="h3">{formatPrice(total)}</AppText>
      </View>
    </View>
  );
}
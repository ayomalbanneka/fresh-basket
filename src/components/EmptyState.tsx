import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Icon, { type IconName } from "@/components/Icon";
import { colors } from "@/theme/colors";
import type { ReactNode } from "react";
import { View } from "react-native";

type Props = {
  icon: IconName;
  tone: "brand" | "accent" | "neutral" | "danger";
  children?: ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  actionVariant?: "primary" | "secondary";
  onAction: () => void;
};

const looks = {
  brand: { circle: "bg-brand-tint", icon: colors.brandDark },
  accent: { circle: "bg-accent-tint", icon: colors.accent },
  neutral: { circle: "bg-muted", icon: colors.inkSecondary },
  danger: { circle: "bg-danger-tint", icon: colors.danger },
} as const;

export default function EmptyState({
  icon,
  tone,
  title,
  description,
  actionLabel,
  actionVariant = "primary",
  onAction,
}: Props) {
  const look = looks[tone];

  return (
    <View className="flex-1 items-center justify-center gap-4 px-8">
      <View
        className={`h-[128px] w-[128px] items-center justify-center rounded-full ${look.circle}`}
      >
        <Icon name={icon} size={56} color={look.icon} strokeWidth={2} />
      </View>
      <AppText variant="h2">{title}</AppText>
      <AppText variant="bodyLg" tone="secondary" className="text-center">
        {description}
      </AppText>
      <Button
        label={actionLabel}
        variant={actionVariant}
        onPress={onAction}
        className="self-stretch"
      />
    </View>
  );
}
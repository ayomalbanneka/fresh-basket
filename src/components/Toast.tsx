import AppText from "@/components/AppText";
import { Pressable, View } from "react-native";

type Props = {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export default function Toast({
  message,
  actionLabel,
  onAction,
  className = "",
}: Props) {
  return (
    <View
      accessibilityLiveRegion="polite"
      className={`h-[60px] flex-row items-center rounded-md bg-inverse pl-4 pr-1 ${className}`}
    >
      <AppText tone="onBrand" className="flex-1" numberOfLines={2}>
        {message}
      </AppText>
      {actionLabel ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          className="h-[44px] justify-center px-4"
        >
          <AppText variant="bodyStrong" tone="onBrand">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
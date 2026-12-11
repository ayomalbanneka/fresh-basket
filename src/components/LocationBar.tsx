import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import { Pressable, View } from "react-native";

type Props = {
  address: string;
  onPressAddress?: () => void;
  onPressBell?: () => void;
};

export default function LocationBar({
  address,
  onPressAddress,
  onPressBell,
}: Props) {
  return (
    <View className="h-[56px] flex-row items-center justify-between gap-3">
      <Pressable
        onPress={onPressAddress}
        accessibilityRole="button"
        accessibilityLabel="Change delivery address"
        className="flex-1"
      >
        <AppText variant="caption" tone="secondary">
          Deliver to
        </AppText>
        <View className="flex-row items-center gap-1">
          <Icon name="pin" size={16} color={colors.brand} />
          <AppText variant="bodyStrong" numberOfLines={1} className="shrink">
            {address}
          </AppText>
          <Icon name="chevDown" size={16} />
        </View>
      </Pressable>

      <Pressable
        onPress={onPressBell}
        accessibilityRole="button"
        accessibilityLabel="Notifications"
        className="h-[44px] w-[44px] items-center justify-center rounded-full border border-line bg-canvas"
      >
        <Icon name="bell" size={22} />
      </Pressable>
    </View>
  );
}
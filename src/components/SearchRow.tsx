import Icon, { type IconName } from "@/components/Icon";
import { colors } from "@/theme/colors";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

type Props = {
  icon: IconName;
  trailing: IconName;
  trailingLabel: string;
  onPress: () => void;
  onTrailingPress: () => void;
  children: ReactNode;
};

export default function SearchRow({
  icon,
  trailing,
  trailingLabel,
  onPress,
  onTrailingPress,
  children,
}: Props) {
  return (
    <View className="h-12 flex-row items-center">
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        className="h-12 flex-1 flex-row items-center gap-3"
      >
        <Icon name={icon} size={20} color={colors.inkSecondary} />
        <View className="flex-1">{children}</View>
      </Pressable>
      <Pressable
        onPress={onTrailingPress}
        accessibilityRole="button"
        accessibilityLabel={trailingLabel}
        className="h-[44px] w-[44px] items-center justify-center"
      >
        <Icon name={trailing} size={18} />
      </Pressable>
    </View>
  );
}
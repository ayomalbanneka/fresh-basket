import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import { Pressable, View } from "react-native";

type Props = { count: number; sortLabel: string; label?: string; onPressSort?: () => void };

export default function ResultBar({ count, sortLabel, label, onPressSort }: Props) {
  return (
    <View className="h-6 flex-row items-center justify-between">
      <AppText tone="secondary">
        {label ?? `${count} ${count === 1 ? "item" : "items"}`}
      </AppText>

      <Pressable
        onPress={onPressSort}
        hitSlop={{ top: 10, bottom: 10, left: 12, right: 0 }}
        accessibilityRole="button"
        accessibilityLabel={`Sort by, currently ${sortLabel}`}
        className="flex-row items-center gap-1"
      >
        <AppText variant="bodyStrong">Sort: {sortLabel}</AppText>
        <Icon name="chevDown" size={16} />
      </Pressable>
    </View>
  );
}
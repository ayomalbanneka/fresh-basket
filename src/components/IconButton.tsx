import Icon, { type IconName } from "@/components/Icon";
import { Pressable } from "react-native";

type Props = { icon: IconName; label: string; onPress?: () => void };

export default function IconButton({ icon, label, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      className="h-[44px] w-[44px] items-center justify-center rounded-full border border-line bg-canvas active:bg-subtle"
    >
      <Icon name={icon} size={22} />
    </Pressable>
  );
}
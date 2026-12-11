import AppText from "@/components/AppText";
import Icon, { type IconName } from "@/components/Icon";
import { colors } from "@/theme/colors";
import { Pressable, View } from "react-native";

type Props = {
  icon: IconName;
  label: string;
  value?: string;
  onPress?: () => void;
};

export default function ListRow({ icon, label, value, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="h-16 flex-row items-center gap-4 border-b border-line active:bg-subtle"
    >
      <View className="h-[44px] w-[44px] items-center justify-center rounded-md bg-brand-tint">
        <Icon name={icon} size={22} color={colors.brandDark} />
      </View>
      <AppText variant="bodyLg" className="flex-1">
        {label}
      </AppText>
      {value ? <AppText tone="secondary">{value}</AppText> : null}
      <Icon name="chevRight" size={18} color={colors.inkSecondary} />
    </Pressable>
  );
}
import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import { Pressable } from "react-native";

export default function SearchBar({ onPress }: { onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="search"
      accessibilityLabel="Search products"
      className="h-[52px] flex-row items-center gap-3 rounded-md border border-line bg-subtle px-4"
    >
      <Icon name="search" size={22} color={colors.inkSecondary} />
      <AppText variant="bodyLg" tone="secondary">
        Search fruits, milk, bread…
      </AppText>
    </Pressable>
  );
}
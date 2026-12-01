import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import { View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 flex-row items-center justify-center gap-6 bg-canvas">
      <Icon name="home" size={22} />
      <Icon name="search" size={22} color={colors.brand} />
      <Icon name="bell" size={22} color={colors.inkSecondary} />
      <Icon name="check" size={22} color={colors.brandDark} />
    </View>
  );
}
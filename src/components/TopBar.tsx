import AppText from "@/components/AppText";
import IconButton from "@/components/IconButton";
import type { ReactNode } from "react";
import { View } from "react-native";

type Props = { title: string; onBack?: () => void; right?: ReactNode };

export default function TopBar({ title, onBack, right }: Props) {
  return (
    <View className="h-[44px] flex-row items-center px-4">
      <IconButton icon="chevLeft" label="Go back" onPress={onBack} />
      <AppText variant="h3" numberOfLines={1} className="flex-1 px-2 text-center">
        {title}
      </AppText>
      {right ?? <View className="h-[44px] w-[44px]" />}
    </View>
  );
}
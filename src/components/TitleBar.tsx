import AppText from "@/components/AppText";
import type { ReactNode } from "react";
import { View } from "react-native";

type Props = { title: string; right?: ReactNode };

export default function TitleBar({ title, right }: Props) {
  return (
    <View className="h-[56px] flex-row items-center justify-between px-4">
      <AppText variant="h1">{title}</AppText>
      {right}
    </View>
  );
}
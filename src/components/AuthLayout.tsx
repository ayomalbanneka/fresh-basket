import AppText from "@/components/AppText";
import TopBar from "@/components/TopBar";
import { useRouter } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  barTitle: string;
  heading: string;
  subtitle: string;
  footerText: string;
  footerAction: string;
  onFooterAction: () => void;
  children: ReactNode;
};

export default function AuthLayout({
  barTitle,
  heading,
  subtitle,
  footerText,
  footerAction,
  onFooterAction,
  children,
}: Props) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TopBar
        title={barTitle}
        onBack={() =>
          router.canGoBack() ? router.back() : router.replace("/onboarding")
        }
      />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerClassName="gap-4 px-4 pb-6 pt-6"
      >
        <View className="gap-2">
          <AppText variant="h1">{heading}</AppText>
          <AppText variant="bodyLg" tone="secondary">
            {subtitle}
          </AppText>
        </View>
        {children}
      </ScrollView>

      <View
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="flex-row items-center justify-center pt-3"
      >
        <AppText tone="secondary">{footerText}</AppText>
        <Pressable
          onPress={onFooterAction}
          accessibilityRole="button"
          className="h-[44px] justify-center px-2"
        >
          <AppText variant="bodyStrong" tone="brand">
            {footerAction}
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}
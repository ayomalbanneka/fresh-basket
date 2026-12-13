import { useAuthSession } from "@/hooks/useAuthSession";
import { useShopSync } from "@/hooks/useShopSync";
import { queryClient } from "@/lib/queryClient";
import { selectSignedIn, useAppStore } from "@/store/useAppStore";
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/plus-jakarta-sans";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const signedIn = useAppStore(selectSignedIn);
  const authReady = useAuthSession();

  useShopSync();

  const [loaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  useEffect(() => {
    if (loaded && authReady) SplashScreen.hideAsync();
  }, [loaded, authReady]);

  if (!loaded || !authReady) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#FFFFFF" },
          }}
        >
          <Stack.Protected guard={!signedIn}>
            <Stack.Screen name="splash" options={{ animation: "fade" }} />
            <Stack.Screen name="onboarding" options={{ animation: "fade" }} />
            <Stack.Screen name="login" />
            <Stack.Screen name="signup" />
          </Stack.Protected>

          <Stack.Protected guard={signedIn} redirectTo="/splash">
            <Stack.Screen name="(tabs)" options={{ animation: "fade" }} />
            <Stack.Screen name="products" />
            <Stack.Screen name="product/[id]" />
            <Stack.Screen name="checkout" />
            <Stack.Screen name="order-confirmation" options={{ animation: "fade" }} />
            <Stack.Screen name="order/[id]" />
            <Stack.Screen name="search" options={{ animation: "fade" }} />
            <Stack.Screen name="addresses" />
            <Stack.Screen name="address/[id]" />
            <Stack.Screen name="edit-profile" />
          </Stack.Protected>
        </Stack>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
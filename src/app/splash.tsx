import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import { art } from "@/data/art";
import { useAppStore } from "@/store/useAppStore";
import { colors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Image, View } from "react-native";
import Animated, {
    cancelAnimation,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Dot({ delay }: { delay: number }) {
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(reduceMotion ? 1 : 0.4);

  useEffect(() => {
    if (reduceMotion) return;
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 400 }),
          withTiming(0.4, { duration: 400 }),
        ),
        -1,
      ),
    );
    return () => cancelAnimation(opacity);
  }, [delay, reduceMotion, opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View style={style}>
      <View className="h-2 w-2 rounded-full bg-white" />
    </Animated.View>
  );
}

export default function Splash() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
        const timer = setTimeout(
      () =>
        router.replace(
          useAppStore.getState().seenOnboarding ? "/login" : "/onboarding",
        ),
      1800,
    );

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-brand">
      <StatusBar style="light" />

      <View className="h-24 w-24 items-center justify-center rounded-xl bg-canvas">
        <Icon name="bag" size={48} color={colors.brandDark} />
      </View>

      <AppText variant="display" tone="onBrand">
        Fresh Basket
      </AppText>
      <AppText variant="bodyLg" tone="onBrand">
        Groceries, delivered fresh.
      </AppText>

      <View className="flex-row gap-4">
        {(["apple", "avocado", "orange"] as const).map((key) => (
          <View
            key={key}
            className="h-20 w-20 items-center justify-center rounded-full bg-canvas"
          >
            <Image source={art[key]} className="h-14 w-14" resizeMode="contain" />
          </View>
        ))}
      </View>

      <View
        style={{ bottom: insets.bottom + 40 }}
        className="absolute flex-row gap-2"
      >
        <Dot delay={0} />
        <Dot delay={200} />
        <Dot delay={400} />
      </View>
    </View>
  );
}
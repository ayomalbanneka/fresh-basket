import AppText from "@/components/AppText";
import Button from "@/components/Button";
import { art } from "@/data/art";
import { onboardingPages } from "@/data/onboarding";
import { useAppStore } from "@/store/useAppStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Image,
    ScrollView,
    View,
    useWindowDimensions,
    type NativeScrollEvent,
    type NativeSyntheticEvent,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Onboarding() {
    const insets = useSafeAreaInsets();
    const { width } = useWindowDimensions();
    const [page, setPage] = useState(0);
    const router = useRouter();
    const finishOnboarding = useAppStore((s) => s.finishOnboarding);

    const go = (path: "/signup" | "/login") => {
        finishOnboarding();
        router.push(path);
    };

    const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) =>
        setPage(Math.round(e.nativeEvent.contentOffset.x / width));

    return (
        <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
            <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={onScrollEnd}
                style={{ flexGrow: 0 }}
            >
                {onboardingPages.map((p) => (
                    <View key={p.title} style={{ width }} className="gap-6 px-4 pt-2">
                        <View className="h-[340px] items-center justify-center rounded-xl bg-brand-tint">
                            <View className="w-[256px] flex-row flex-wrap gap-2">
                                {p.art.map((key) => (
                                    <View
                                        key={key}
                                        className="h-20 w-20 items-center justify-center rounded-lg bg-canvas"
                                    >
                                        <Image
                                            source={art[key]}
                                            className="h-14 w-14"
                                            resizeMode="contain"
                                        />
                                    </View>
                                ))}
                            </View>
                        </View>

                        <View className="gap-3">
                            <AppText variant="h1">{p.title}</AppText>
                            <AppText variant="bodyLg" tone="secondary">
                                {p.description}
                            </AppText>
                        </View>
                    </View>
                ))}
            </ScrollView>

            <View className="flex-row gap-2 px-4 pt-3">
                {onboardingPages.map((p, i) => (
                    <View
                        key={p.title}
                        className={`h-2 rounded-full ${i === page ? "w-6 bg-brand" : "w-2 bg-disabled"
                            }`}
                    />
                ))}
            </View>

            <View className="flex-1" />

            <View
                style={{ paddingBottom: Math.max(insets.bottom, 16) + 8 }}
                className="gap-2 px-4"
            >
                <Button label="Get started" onPress={() => go("/signup")} />
                <Button
                    label="I already have an account"
                    variant="ghost"
                    onPress={() => go("/login")}
                />
            </View>
        </View>
    );
}
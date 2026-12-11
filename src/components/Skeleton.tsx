import { useEffect, type ReactNode } from "react";
import { View, useWindowDimensions } from "react-native";
import Animated, {
    cancelAnimation,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated";

export function Skeleton({ className = "" }: { className?: string }) {
    return <View className={`bg-muted ${className}`} />;
}

type PulseProps = { children: ReactNode; className?: string; label?: string };

export function SkeletonPulse({
    children,
    className = "",
    label = "Loading",
}: PulseProps) {
    const reduceMotion = useReducedMotion();
    const opacity = useSharedValue(1);

    useEffect(() => {
        if (reduceMotion) return;
        opacity.value = withRepeat(
            withSequence(
                withTiming(0.5, { duration: 700 }),
                withTiming(1, { duration: 700 }),
            ),
            -1,
        );
        return () => cancelAnimation(opacity);
    }, [reduceMotion, opacity]);

    const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

    return (
        <Animated.View style={style}>
            <View
                accessible
                accessibilityRole="progressbar"
                accessibilityLabel={label}
                className={className}
            >
                {children}
            </View>
        </Animated.View>
    );
}

export function ProductGridSkeleton({ rows = 2 }: { rows?: number }) {
    const { width } = useWindowDimensions();
    const cardWidth = (width - 32 - 12) / 2; // same as ProductGrid

    return (
        <View className="flex-row flex-wrap gap-3">
            {Array.from({ length: rows * 2 }, (_, i) => (
                <View key={i} style={{ width: cardWidth }} className="gap-3">
                    <Skeleton className="h-[136px] rounded-lg" />
                    <Skeleton className="h-4 w-[120px] rounded-full" />
                    <Skeleton className="h-3 w-16 rounded-full" />
                    <View className="h-[44px] flex-row items-center justify-between">
                        <Skeleton className="h-5 w-14 rounded-full" />
                        <Skeleton className="h-[44px] w-[44px] rounded-full" />
                    </View>
                </View>
            ))}
        </View>
    );
}

export function ListingSkeleton() {
    return (
        <SkeletonPulse className="gap-4 px-4 pt-2" label="Loading products">
            <View className="flex-row gap-2">
                <Skeleton className="h-[44px] w-[72px] rounded-full" />
                <Skeleton className="h-[44px] w-24 rounded-full" />
                <Skeleton className="h-[44px] w-[120px] rounded-full" />
            </View>
            <ProductGridSkeleton />
        </SkeletonPulse>
    );
}
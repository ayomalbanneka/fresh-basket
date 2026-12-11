import type { ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function BottomBar({ children }: { children: ReactNode }) {
    const insets = useSafeAreaInsets();

    return (
        <View
            style={{ paddingBottom: Math.max(insets.bottom, 16) }}
            className="flex-row items-center gap-3 border-t border-line bg-canvas px-4 pt-4"
        >
            {children}
        </View>
    );
}
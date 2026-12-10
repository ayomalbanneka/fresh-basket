import AppText from "@/components/AppText";
import Icon, { type IconName } from "@/components/Icon";
import { selectCartCount, useShopStore } from "@/store/useShopStore";
import { colors } from "@/theme/colors";
import { cardShadow } from "@/theme/shadows";
import type { Tabs } from "expo-router/js-tabs";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, View } from "react-native";

type TabBarProps = Parameters<
    NonNullable<ComponentProps<typeof Tabs>["tabBar"]>
>[0];

const tabs: Record<string, { label: string; icon: IconName }> = {
    index: { label: "Home", icon: "home" },
    favourites: { label: "Favourites", icon: "heart" },
    cart: { label: "Cart", icon: "bag" },
    orders: { label: "Orders", icon: "receipt" },
    profile: { label: "Profile", icon: "user" },
};

export default function TabBar({
    state,
    emitter,
    navigateToTab,
    insets,
}: TabBarProps) {
    const cartCount = useShopStore(selectCartCount);

    return (
        <View
            style={{ paddingBottom: insets.bottom }}
            className="flex-row border-t border-line bg-canvas px-2 pt-2"
        >
            {state.routes.map((route, index) => {
                const tab = tabs[route.name];
                if (!tab) return null;
                const focused = state.index === index;

                const onPress = () => {
                    const event = emitter.emit({
                        type: "tabPress",
                        target: route.key,
                        canPreventDefault: true,
                    });
                    if (!focused && !event.defaultPrevented) {
                        navigateToTab(route.key);
                    }
                };

                return (
                    <Pressable
                        key={route.key}
                        onPress={onPress}
                        accessibilityRole="tab"
                        accessibilityLabel={tab.label}
                        accessibilityState={{ selected: focused }}
                        style={focused ? styles.focusedTab : undefined}
                        className="h-[52px] flex-1 items-center gap-1"
                    >
                        <View
                            style={focused ? cardShadow : undefined}
                            className={`h-[32px] w-[56px] items-center justify-center rounded-full ${focused ? "bg-brand-tint" : ""
                                }`}
                        >
                            <Icon
                                name={tab.icon}
                                size={24}
                                color={focused ? colors.brandDark : colors.inkSecondary}
                            />
                            {route.name === "cart" && cartCount > 0 ? (
                                <View className="absolute -top-0.5 left-8 h-5 w-5 items-center justify-center rounded-full bg-accent">
                                    <AppText variant="caption" tone="onBrand">
                                        {cartCount > 9 ? "9+" : cartCount}
                                    </AppText>
                                </View>
                            ) : null}
                        </View>
                        <AppText variant="caption" tone={focused ? "brand" : "secondary"}>
                            {tab.label}
                        </AppText>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    focusedTab: {
        zIndex: 1,
    },
});
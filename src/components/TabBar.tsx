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
                        style={styles.tab}
                    >
                        <View style={styles.pill}>
                            {focused ? <View style={styles.highlight} /> : null}

                            <Icon
                                name={tab.icon}
                                size={24}
                                color={focused ? colors.brandDark : colors.inkSecondary}
                            />

                            {route.name === "cart" && cartCount > 0 ? (
                                <View style={styles.badge}>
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
    tab: {
        flex: 1,
        height: 52,
        alignItems: "center",
        gap: 4,
    },
    pill: {
        width: 56,
        height: 32,
        alignItems: "center",
        justifyContent: "center",
    },
    highlight: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        borderRadius: 16,
        backgroundColor: colors.brandTint,
        ...cardShadow,
    },
    badge: {
        position: "absolute",
        top: -2,
        left: 32,
        width: 20,
        height: 20,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.accent,
        zIndex: 2,
    },
});
import NoConnection from "@/components/NoConnection";
import { ListingSkeleton } from "@/components/Skeleton";
import TabBar from "@/components/TabBar";
import { useProducts } from "@/hooks/useProducts";
import { Tabs } from "expo-router/js-tabs";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
    const insets = useSafeAreaInsets();
    const { status, isFetching, refetch } = useProducts();

    if (status !== "success") {
        return (
            <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
                {isFetching ? <ListingSkeleton /> : <NoConnection onRetry={() => refetch()} />}
            </View>
        );
    }
    return (
        <Tabs
            tabBar={(props) => <TabBar {...props} />}
            screenOptions={{ headerShown: false, animation: "fade" }}
        >
            <Tabs.Screen name="index" />
            <Tabs.Screen name="favourites" />
            <Tabs.Screen name="cart" />
            <Tabs.Screen name="orders" />
            <Tabs.Screen name="profile" />
        </Tabs>
    );
}
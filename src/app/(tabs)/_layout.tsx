import TabBar from "@/components/TabBar";
import { Tabs } from "expo-router/js-tabs";

export default function TabsLayout() {
    return (
        <Tabs
            tabBar={(props) => <TabBar {...props} />}
            screenOptions={{ headerShown: false }}
        >
            <Tabs.Screen name="index" />
            <Tabs.Screen name="favourites" />
            <Tabs.Screen name="cart" />
            <Tabs.Screen name="orders" />
            <Tabs.Screen name="profile" />
        </Tabs>
    );
}
import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import ListRow from "@/components/ListRow";
import TitleBar from "@/components/TitleBar";
import { initials } from "@/data/user";
import { useAddresses } from "@/hooks/useAddresses";
import { signOutUser } from "@/services/auth";
import { useAppStore } from "@/store/useAppStore";
import { colors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Profile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const { data: addresses } = useAddresses();

  if (!user) return null;

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TitleBar title="Profile" />

      <ScrollView contentContainerClassName="gap-4 px-4 pb-6 pt-2">
        <View className="h-24 flex-row items-center gap-4 rounded-lg bg-subtle px-4">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-brand-tint">
            <AppText variant="h2" tone="brand">
              {initials(user.name)}
            </AppText>
          </View>
          <View className="flex-1">
            <AppText variant="h3" numberOfLines={1}>
              {user.name}
            </AppText>
            <AppText tone="secondary" numberOfLines={1}>
              {user.email}
            </AppText>
          </View>
          <Pressable
            onPress={() => router.push("/edit-profile")}
            accessibilityRole="button"
            accessibilityLabel="Edit profile"
            className="h-[44px] justify-center pl-2"
          >
            <AppText variant="bodyStrong" tone="brand">
              Edit
            </AppText>
          </Pressable>
        </View>

        <View>
          <ListRow
            icon="pin"
            label="Addresses"
            value={addresses ? `${addresses.length} saved` : undefined}
            onPress={() => router.push("/addresses")}
          />
          <ListRow icon="card" label="Payment methods" value="Visa 4417" />
          <ListRow icon="bell" label="Notifications" />
          <ListRow icon="sliders" label="Preferences" />
          <ListRow icon="help" label="Help & support" />
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={signOutUser}
          className="h-[52px] flex-row items-center justify-center gap-2 rounded-md border-[1.5px] border-danger active:bg-danger-tint"
        >
          <Icon name="logout" size={20} color={colors.danger} />
          <AppText variant="button" tone="danger">
            Log out
          </AppText>
        </Pressable>
      </ScrollView>
    </View>
  );
}
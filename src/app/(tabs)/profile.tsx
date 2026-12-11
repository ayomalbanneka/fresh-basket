import AppText from "@/components/AppText";
import Icon, { type IconName } from "@/components/Icon";
import ListRow from "@/components/ListRow";
import TitleBar from "@/components/TitleBar";
import { initials, user } from "@/data/user";
import { signOutUser } from "@/services/auth";
import { colors } from "@/theme/colors";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const rows: { icon: IconName; label: string; value?: string }[] = [
  { icon: "pin", label: "Addresses", value: "2 saved" },
  { icon: "card", label: "Payment methods", value: "Visa 4417" },
  { icon: "bell", label: "Notifications" },
  { icon: "sliders", label: "Preferences" },
  { icon: "help", label: "Help & support" },
];

export default function Profile() {
  const insets = useSafeAreaInsets();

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
          {rows.map((r) => (
            <ListRow key={r.label} icon={r.icon} label={r.label} value={r.value} />
          ))}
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
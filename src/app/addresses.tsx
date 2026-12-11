import AppText from "@/components/AppText";
import Button from "@/components/Button";
import EmptyState from "@/components/EmptyState";
import Icon from "@/components/Icon";
import NoConnection from "@/components/NoConnection";
import { ListingSkeleton } from "@/components/Skeleton";
import TopBar from "@/components/TopBar";
import { useAddresses } from "@/hooks/useAddresses";
import { colors } from "@/theme/colors";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Addresses() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data, status, isFetching, refetch } = useAddresses();

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/profile");
  const add = () =>
    router.push({ pathname: "/address/[id]", params: { id: "new" } });

  let content;
  if (status === "pending" && isFetching) {
    content = <ListingSkeleton />;
  } else if (status !== "success") {
    content = <NoConnection onRetry={() => refetch()} />;
  } else if (data.length === 0) {
    content = (
      <EmptyState
        icon="pin"
        tone="brand"
        title="No addresses yet"
        description="Add a delivery address and it will be ready at checkout."
        actionLabel="Add an address"
        onAction={add}
      />
    );
  } else {
    content = (
      <ScrollView contentContainerClassName="gap-3 px-4 pb-6 pt-2">
        {data.map((a) => (
          <Pressable
            key={a.id}
            onPress={() =>
              router.push({ pathname: "/address/[id]", params: { id: a.id } })
            }
            accessibilityRole="button"
            accessibilityLabel={`Edit ${a.label}`}
            className="flex-row items-center gap-3 rounded-lg border border-line bg-canvas p-4 active:bg-subtle"
          >
            <View className="h-[44px] w-[44px] items-center justify-center rounded-md bg-brand-tint">
              <Icon name="pin" size={22} color={colors.brandDark} />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <AppText variant="bodyStrong">{a.label}</AppText>
                {a.isDefault ? (
                  <View className="rounded-full bg-brand-tint px-2 py-0.5">
                    <AppText variant="caption" tone="brand">
                      Default
                    </AppText>
                  </View>
                ) : null}
              </View>
              <AppText tone="secondary" numberOfLines={2}>
                {a.line}
              </AppText>
            </View>
            <Icon name="chevRight" size={18} color={colors.inkSecondary} />
          </Pressable>
        ))}
        <Button label="Add address" variant="secondary" onPress={add} />
      </ScrollView>
    );
  }

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TopBar title="Addresses" onBack={goBack} />
      {content}
    </View>
  );
}
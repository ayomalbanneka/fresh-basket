import AppText from "@/components/AppText";
import Button from "@/components/Button";
import InputField from "@/components/InputField";
import TopBar from "@/components/TopBar";
import { updateFullName } from "@/services/auth";
import { useAppStore } from "@/store/useAppStore";
import { nameError } from "@/utils/validation";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function EditProfile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const user = useAppStore((s) => s.user);

  const [name, setName] = useState(user?.name ?? "");
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/profile");

  const save = async () => {
    if (busy) return;
    const problem = nameError(name);
    setError(problem);
    setFormError(null);
    if (problem) return;

    setBusy(true);
    const result = await updateFullName(name);
    setBusy(false);
    if (result.ok) goBack();
    else setFormError(result.message);
  };

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TopBar title="Edit profile" onBack={goBack} />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-4 px-4 pb-6 pt-2"
      >
        <InputField
          label="Full name"
          value={name}
          onChangeText={(t) => {
            setName(t);
            if (error) setError(undefined);
          }}
          error={error}
          autoCapitalize="words"
          autoComplete="name"
        />
        <InputField label="Email" value={user?.email ?? ""} disabled />
        {formError ? <AppText tone="danger">{formError}</AppText> : null}
      </ScrollView>

      <View
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="px-4 pt-2"
      >
        <Button label="Save changes" onPress={save} loading={busy} />
      </View>
    </View>
  );
}
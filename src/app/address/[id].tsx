import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Checkbox from "@/components/Checkbox";
import InputField from "@/components/InputField";
import TopBar from "@/components/TopBar";
import { refreshAddresses, useAddresses } from "@/hooks/useAddresses";
import {
    createAddress,
    deleteAddress,
    updateAddress,
    type Address,
} from "@/services/addresses";
import { orderErrorMessage } from "@/services/orders";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Form({ existing, isFirst }: { existing?: Address; isFirst: boolean }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [label, setLabel] = useState(existing?.label ?? "");
  const [line, setLine] = useState(existing?.line ?? "");
  const [makeDefault, setMakeDefault] = useState(existing?.isDefault ?? isFirst);
  const [errors, setErrors] = useState<{ label?: string; line?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/addresses");

  const save = async () => {
    if (busy) return;
    const next = {
      label: label.trim() ? undefined : "Enter a name, like Home or Work",
      line: line.trim() ? undefined : "Enter the delivery address",
    };
    setErrors(next);
    setFormError(null);
    if (next.label || next.line) return;

    setBusy(true);
    try {
      const input = { label: label.trim(), line: line.trim(), makeDefault };
      if (existing) await updateAddress(existing.id, input);
      else await createAddress(input);
      await refreshAddresses();
      goBack();
    } catch (e) {
      setFormError(orderErrorMessage(e));
      setBusy(false);
    }
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert("Delete address?", `${existing.label} will be removed.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteAddress(existing.id, existing.isDefault);
            await refreshAddresses();
            goBack();
          } catch (e) {
            setFormError(orderErrorMessage(e));
          }
        },
      },
    ]);
  };

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-canvas">
      <TopBar title={existing ? "Edit address" : "New address"} onBack={goBack} />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="gap-4 px-4 pb-6 pt-2"
      >
        <InputField
          label="Name"
          value={label}
          onChangeText={(t) => {
            setLabel(t);
            if (errors.label) setErrors((e) => ({ ...e, label: undefined }));
          }}
          error={errors.label}
          placeholder="Home, Work, Mum's place"
          maxLength={30}
        />
        <InputField
          label="Address"
          value={line}
          onChangeText={(t) => {
            setLine(t);
            if (errors.line) setErrors((e) => ({ ...e, line: undefined }));
          }}
          error={errors.line}
          placeholder="House number, street, town"
          maxLength={200}
        />

        {existing?.isDefault ? null : (
          <Checkbox checked={makeDefault} onChange={setMakeDefault}>
            Use as my default address
          </Checkbox>
        )}

        {formError ? <AppText tone="danger">{formError}</AppText> : null}
      </ScrollView>

      <View
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="gap-2 px-4 pt-2"
      >
        <Button label="Save address" onPress={save} loading={busy} />
        {existing ? (
          <Button label="Delete address" variant="ghost" onPress={remove} />
        ) : null}
      </View>
    </View>
  );
}

export default function AddressScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const isNew = id === "new";
  const { data, isPending } = useAddresses();

  if (!isNew && isPending) return <View className="flex-1 bg-canvas" />;

  const existing = isNew ? undefined : data?.find((a) => a.id === id);

  if (!isNew && !existing) {
    return (
      <View className="flex-1 items-center justify-center bg-canvas">
        <AppText tone="secondary">Address not found.</AppText>
      </View>
    );
  }

  return (
    <Form key={id} existing={existing} isFirst={(data?.length ?? 0) === 0} />
  );
}
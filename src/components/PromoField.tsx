import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import { useState } from "react";
import { TextInput, View } from "react-native";

type Props = {
  appliedCode: string | null;
  onApply: (code: string) => boolean;
  onClear: () => void;
};

export default function PromoField({ appliedCode, onApply, onClear }: Props) {
  const [text, setText] = useState("");
  const [invalid, setInvalid] = useState(false);

  const apply = () => {
    const ok = onApply(text.trim().toUpperCase());
    setInvalid(!ok);
    if (ok) setText("");
  };

  return (
    <View className="gap-2">
      <View className="flex-row gap-3">
        <View
          className={`h-[52px] flex-1 flex-row items-center gap-3 rounded-md border bg-canvas px-4 ${
            invalid ? "border-danger" : "border-line-strong"
          }`}
        >
          <Icon name="tag" size={20} color={colors.inkSecondary} />
          <TextInput
            value={appliedCode ?? text}
            onChangeText={(t) => {
              setText(t);
              setInvalid(false);
            }}
            editable={!appliedCode}
            autoCapitalize="characters"
            autoCorrect={false}
            placeholder="Promo code"
            placeholderTextColor={colors.inkDisabled}
            returnKeyType="done"
            onSubmitEditing={apply}
            accessibilityLabel="Promo code"
            className="flex-1 font-jakarta-medium text-body-lg text-ink"
          />
        </View>
        <Button
          label={appliedCode ? "Clear" : "Apply"}
          variant="secondary"
          onPress={appliedCode ? onClear : apply}
          disabled={!appliedCode && text.trim() === ""}
          className="w-[97px]"
        />
      </View>
      {invalid ? (
        <AppText variant="caption" tone="danger">
          That code isn't valid.
        </AppText>
      ) : null}
    </View>
  );
}
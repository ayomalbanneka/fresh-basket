import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: boolean;
  children: ReactNode;
};

export default function Checkbox({ checked, onChange, error, children }: Props) {
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      className="h-12 flex-row items-center gap-3"
    >
      <View
        className={`h-6 w-6 items-center justify-center rounded-sm ${
          checked
            ? "bg-brand"
            : `border-2 bg-canvas ${error ? "border-danger" : "border-line-strong"}`
        }`}
      >
        {checked ? (
          <Icon name="check" size={16} color={colors.white} strokeWidth={2.5} />
        ) : null}
      </View>
      <AppText tone="secondary" className="flex-1">
        {children}
      </AppText>
    </Pressable>
  );
}
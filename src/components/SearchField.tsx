import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import { useState, type ComponentRef, type Ref } from "react";
import { Pressable, TextInput, View } from "react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  onClear: () => void;
  onFocus?: () => void;
  inputRef?: Ref<ComponentRef<typeof TextInput>>;
  autoFocus?: boolean;
};

export default function SearchField({
  value,
  onChangeText,
  onSubmit,
  onClear,
  onFocus,
  inputRef,
  autoFocus,
}: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={`h-[52px] flex-1 flex-row items-center gap-3 rounded-md bg-canvas ${
        focused ? "border-2 border-brand px-[15px]" : "border border-line px-4"
      }`}
    >
      <Icon
        name="search"
        size={22}
        color={focused ? colors.brandDark : colors.inkSecondary}
      />
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        onFocus={() => {
          setFocused(true);
          onFocus?.();
        }}
        onBlur={() => setFocused(false)}
        autoFocus={autoFocus}
        returnKeyType="search"
        autoCorrect={false}
        placeholder="Search fruits, milk, bread…"
        placeholderTextColor={colors.inkSecondary}
        selectionColor={colors.brand}
        cursorColor={colors.brand}
        accessibilityLabel="Search products"
        className="flex-1 font-jakarta-regular text-body-lg text-ink"
      />
      {value.length > 0 ? (
        <Pressable
          onPress={onClear}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          className="-mr-3 h-[44px] w-[44px] items-center justify-center"
        >
          <Icon name="close" size={18} />
        </Pressable>
      ) : null}
    </View>
  );
}
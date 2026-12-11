import { colors } from "@/theme/colors";
import { useState, type ComponentRef, type Ref } from "react";
import { TextInput, TextInputProps, View } from "react-native";
import AppText from "./AppText";

export type InputRef = ComponentRef<typeof TextInput>;

type Props = TextInputProps & {
    label: string;
    error?: string;
    disabled?: boolean;
    className?: string;
    inputRef?: Ref<InputRef>;
}

export default function InputField({
    label,
    error,
    disabled = false,
    className = "",
    onFocus,
    onBlur,
    inputRef,
    ...rest
}: Props) {
    const [focused, setFocused] = useState(false);

    const box = disabled
        ? "border border-line bg-muted"
        : error
            ? "border-2 border-danger bg-canvas"
            : focused
                ? "border-2 border-brand bg-canvas"
                : "border border-line-strong bg-canvas"

    return (
        <View className={`gap-2 ${className}`}>
            <AppText variant="caption" tone="secondary">
                {label}
            </AppText>

            <View className={`h-[52px] justify-center rounded-md px-4 ${box}`}>
                <TextInput
                    {...rest}
                    ref={inputRef}
                    editable={!disabled}
                    placeholderTextColor={
                        disabled ? colors.inkDisabled : colors.inkSecondary
                    }

                    onFocus={(e) => {
                        setFocused(true);
                        onFocus?.(e);
                    }}

                    onBlur={(e) => {
                        setFocused(false);
                        onBlur?.(e);
                    }}

                    className={`p-0 font-jakarta-regular text-body-lg ${disabled ? "text-ink-disabled" : "text-ink"}`}
                />
            </View>

            {error ? (
                <AppText variant="caption" tone="danger">
                    {error}
                </AppText>
            ) : null}
        </View>
    )
}
import { colors } from "@/theme/colors";
import { useState } from "react";
import { TextInput, TextInputProps, View } from "react-native";
import AppText from "./AppText";


type Props = TextInputProps & {
    label: string;
    error?: string;
    disabled?: boolean;
    className?: string;
}

export default function InputField({
    label,
    error,
    disabled = false,
    className = "",
    onFocus,
    onBlur,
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
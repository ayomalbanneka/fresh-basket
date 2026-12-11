import { colors } from "@/theme/colors";
import { ActivityIndicator, Pressable } from "react-native";
import AppText from "./AppText";


type Variant = "primary" | "secondary" | "ghost";

type Props = {
    label: string;
    onPress?: () => void;
    variant?: Variant;
    disabled?: boolean;
    loading?: boolean;
    className?: string;
};

const box = {
    primary: {
        base: "bg-brand",
        pressed: "active:bg-brand-pressed",
        disabled: "bg-disabled",
    },
    secondary: {
        base: "border-[1.5px] border-brand",
        pressed: "active:bg-brand-tint",
        disabled: "border-[1.5px] border-line",
    },
    ghost: {
        base: "",
        pressed: "active:bg-brand-tint",
        disabled: "",
    }
} as const;

export default function Button({
    label,
    onPress,
    variant = "primary",
    disabled = false,
    loading = false,
    className = ""

}: Props) {
    const inactive = disabled || loading;
    const v = box[variant];
    const look = disabled ? v.disabled : loading ? v.base : `${v.base} ${v.pressed}`;
    const tone = disabled ? "disabled" : variant === "primary" ? "onBrand" : "brand";

    return (
        <Pressable
            onPress={onPress}
            disabled={inactive}
            accessibilityRole="button"
            accessibilityState={{ disabled: inactive, busy: loading }}
            className={`h-[52px] flex-row items-center justify-center rounded-md px-6 ${look} ${className}`}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === "primary" ? colors.white : colors.brandDark}
                />
            ) : (
                <AppText 
                variant="button" 
                tone={tone}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
                >
                    {label}
                </AppText>
            )}
        </Pressable>
    )
}
import { Text, TextProps } from "react-native";


const variants = {
    display: "font-jakarta-extrabold text-display",
    h1: "font-jakarta-bold text-h1",
    h2: "font-jakarta-bold text-h2",
    h3: "font-jakarta-semibold text-h3",
    bodyLg: "font-jakarta-regular text-body-lg",
    body: "font-jakarta-regular text-body",
    bodyStrong: "font-jakarta-semibold text-body",
    caption: "font-jakarta-medium text-caption",
    overline: "font-jakarta-semibold text-overline uppercase",
    button: "font-jakarta-semibold text-body-lg",
    buttonSmall: "font-jakarta-semibold text-body",
    price: "font-jakarta-bold text-body-lg",
} as const;

const tones = {
    primary: "text-ink",
    secondary: "text-ink-secondary",
    disabled: "text-ink-disabled",
    brand: "text-brand-pressed",
    onBrand: "text-white",
    danger: "text-danger",
    warning: "text-warning",
    info: "text-info",
    accent: "text-accent",
} as const;

type Props = TextProps & {
    variant?: keyof typeof variants;
    tone?: keyof typeof tones;
    className?: string;
}

export default function AppText({ variant = "body", tone = "primary", className = "", ...rest }: Props) {
    return (
        <Text className={`${variants[variant]} ${tones[tone]} ${className}`} {...rest} />
    )
}
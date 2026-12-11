import { Pressable } from "react-native";
import AppText from "./AppText";


type Props = {
    label: string;
    selected?: boolean;
    onPress?: () => void;
};

export default function CategoryChip({
    label,
    selected = false,
    onPress,
}: Props) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            className=
            {
                `h-[44px] items-center justify-center rounded-full px-5 
                ${selected ? "bg-brand" : "border border-line bg-canvas"
                }`
            }
        >

            <AppText variant="bodyStrong" tone={selected ? "onBrand" : "primary"}>
                {label}
            </AppText>
        </Pressable>
    )
};

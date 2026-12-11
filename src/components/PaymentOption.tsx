import AppText from "@/components/AppText";
import Icon, { type IconName } from "@/components/Icon";
import { Pressable, View } from "react-native";

type Props = {
    icon: IconName;
    title: string;
    subtitle: string;
    selected: boolean;
    onPress: () => void;
};

export default function PaymentOption({
    icon,
    title,
    subtitle,
    selected,
    onPress,
}: Props) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="radio"
            accessibilityState={{ selected, checked: selected }}
            className={`h-[60px] flex-row items-center gap-3 rounded-lg px-4 ${selected
                    ? "border-[1.5px] border-brand bg-brand-tint"
                    : "border border-line bg-canvas"
                }`}
        >
            <View
                className={`h-6 w-6 items-center justify-center rounded-full border-2 ${selected ? "border-brand" : "border-line-strong"
                    }`}
            >
                {selected ? <View className="h-3 w-3 rounded-full bg-brand" /> : null}
            </View>
            <Icon name={icon} size={22} />
            <View className="flex-1">
                <AppText variant="bodyStrong">{title}</AppText>
                <AppText variant="caption" tone="secondary">
                    {subtitle}
                </AppText>
            </View>
        </Pressable>
    );
}
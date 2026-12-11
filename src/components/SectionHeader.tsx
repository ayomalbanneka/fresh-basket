import { Pressable, View } from "react-native";
import AppText from "./AppText";


type Props = {
    title: string;
    onSeeAll?: () => void;
}

export default function SectionHeader({ title, onSeeAll }: Props) {
    return (
        <View className="h-[44px] flex-row items-center justify-between">
            <AppText variant="h2">{title}</AppText>
            <Pressable
                onPress={onSeeAll}
                accessibilityRole="button"
                accessibilityLabel={`See all ${title}`}
                className="h-[44px] justify-center pl-2"
            >
                <AppText variant="bodyStrong" tone="brand">
                    See all
                </AppText>
            </Pressable>
        </View>
    )
};

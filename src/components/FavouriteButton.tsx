import { colors } from "@/theme/colors";
import { cardShadow } from "@/theme/shadows";
import { HeartSolid } from "iconoir-react-native";
import { Pressable, View } from "react-native";
import Icon from "./Icon";

type Props = {
    selected: boolean;
    onPress: () => void;
    className?: string;
}

export default function FavouriteButton({
    selected,
    onPress,
    className = ""
}: Props) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={
                selected ? "Remove from favourites" : "Add to favourites"
            }
            accessibilityState={{ selected }}
            className={`h-[44px] w-[44px] items-center justify-center ${className}`}
        >
            <View
                style={cardShadow}
                className="h-[36px] w-[36px] items-center justify-center rounded-full bg-canvas"
            >
                {selected ? (
                    <HeartSolid width={20} height={20} color={colors.accent} />
                ) : (
                    <Icon name="heart" size={20} />
                )}
            </View>
        </Pressable>
    );
};

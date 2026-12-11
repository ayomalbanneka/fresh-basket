import AppText from "@/components/AppText";
import FavouriteButton from "@/components/FavouriteButton";
import Icon from "@/components/Icon";
import QuantityStepper from "@/components/QuantityStepper";
import { colors } from "@/theme/colors";
import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, View } from "react-native";

type Props = {
    name: string;
    unit: string;
    price: string;
    art: ReactNode;
    cart: "add" | "added" | "loading" | "unavailable";
    quantity?: number;
    favourite: boolean;
    onToggleFavourite: () => void;
    onAdd: () => void;
    onIncrease: () => void;
    onDecrease: () => void;
    onRemove: () => void;
    className?: string;
    onPress?: () => void;
};

export default function ProductCard({
    name,
    unit,
    price,
    art,
    cart,
    quantity = 1,
    favourite,
    onToggleFavourite,
    onAdd,
    onIncrease,
    onDecrease,
    onRemove,
    className = "",
    onPress,
}: Props) {
    const unavailable = cart === "unavailable";

    return (
        <View className={`gap-3 ${className}`}>
            <Pressable
                onPress={onPress}
                accessible={false}
                className="h-[136px] items-center justify-center overflow-hidden rounded-lg bg-subtle"
            >
                <View className={unavailable ? "opacity-45" : ""}>{art}</View>

                <FavouriteButton
                    selected={favourite}
                    onPress={onToggleFavourite}
                    className="absolute right-1 top-1"
                />

                {unavailable ? (
                    <View className="absolute bottom-2 left-2 rounded-full bg-canvas px-2 py-1">
                        <AppText variant="caption" tone="secondary">
                            Out of stock
                        </AppText>
                    </View>
                ) : null}
            </Pressable>

            <Pressable
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel={`${name}, ${unit}, ${price}. View details`}
                className="gap-1"
            >
                <AppText
                    variant="bodyStrong"
                    tone={unavailable ? "secondary" : "primary"}
                    numberOfLines={2}
                    className="min-h-[40px]"
                >
                    {name}
                </AppText>
                <AppText variant="caption" tone="secondary" numberOfLines={1}>
                    {unit}
                </AppText>
                <AppText
                    variant="price"
                    tone={unavailable ? "secondary" : "primary"}
                    numberOfLines={1}
                >
                    {price}
                </AppText>
            </Pressable>

            <View className="h-[44px]">
                {cart === "add" && (
                    <Pressable
                        onPress={onAdd}
                        accessibilityRole="button"
                        accessibilityLabel={`Add ${name} to cart`}
                        className="h-[44px] flex-row items-center justify-center gap-1 rounded-full bg-brand active:bg-brand-pressed"
                    >
                        <Icon name="plus" size={20} color={colors.white} />
                        <AppText variant="buttonSmall" tone="onBrand">
                            Add
                        </AppText>
                    </Pressable>
                )}

                {cart === "added" && (
                    <QuantityStepper
                        fill
                        quantity={quantity}
                        onIncrease={onIncrease}
                        onDecrease={onDecrease}
                        onRemove={onRemove}
                    />
                )}

                {cart === "loading" && (
                    <View className="h-[44px] items-center justify-center rounded-full bg-brand">
                        <ActivityIndicator color={colors.white} />
                    </View>
                )}

                {unavailable && (
                    <View className="h-[44px] items-center justify-center rounded-full bg-disabled">
                        <AppText variant="buttonSmall" tone="disabled">
                            Unavailable
                        </AppText>
                    </View>
                )}
            </View>
        </View>
    );
}
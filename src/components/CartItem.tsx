import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import QuantityStepper from "@/components/QuantityStepper";
import type { Product } from "@/data/products";
import { colors } from "@/theme/colors";
import { formatPrice } from "@/utils/format";
import { Pressable, View } from "react-native";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import ProductImage from "./ProductImage";

type Props = {
    product: Product;
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
    onRemove: () => void;
};

export default function CartItem({
    product,
    quantity,
    onIncrease,
    onDecrease,
    onRemove,
}: Props) {
    return (
        <ReanimatedSwipeable
            overshootRight={false}
            rightThreshold={40}
            renderRightActions={() => (
                <View className="w-[100px] flex-row justify-end">
                    <Pressable
                        onPress={onRemove}
                        accessibilityRole="button"
                        accessibilityLabel={`Delete ${product.name}`}
                        className="w-[88px] items-center justify-center gap-1 rounded-lg bg-danger"
                    >
                        <Icon name="trash" size={22} color={colors.white} />
                        <AppText variant="caption" tone="onBrand">
                            Delete
                        </AppText>
                    </Pressable>
                </View>
            )}
        >
            <View className="h-[104px] flex-row items-center gap-3 rounded-lg border border-line bg-canvas p-3">
                <View className="h-[80px] w-[80px] items-center justify-center rounded-md bg-subtle">
                    <ProductImage product={product} size={48} />
                </View>

                <View className="flex-1 gap-1">
                    <AppText variant="bodyStrong" numberOfLines={1}>
                        {product.name}
                    </AppText>
                    <AppText variant="caption" tone="secondary">
                        {product.unit}
                    </AppText>
                    <AppText 
                    variant="price"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                    >
                        {formatPrice(product.price * quantity)}
                    </AppText>
                </View>

                <View className="self-center">
                    <QuantityStepper
                        quantity={quantity}
                        onIncrease={onIncrease}
                        onDecrease={onDecrease}
                        onRemove={onRemove}
                    />
                </View>
            </View>
        </ReanimatedSwipeable>
    );
}
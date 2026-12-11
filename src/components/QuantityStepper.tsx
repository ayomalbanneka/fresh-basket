import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import { Pressable, View } from "react-native";

type Props = {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove?: () => void;
  removeAtOne?: boolean;
  className?: string;
};

export default function QuantityStepper({
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
  removeAtOne = true,
  className = "",
}: Props) {
  const isOne = removeAtOne && quantity <= 1;

  return (
    <View
      className={`h-[44px] flex-row items-center self-start rounded-full border border-line bg-canvas ${className}`}
    >
      <Pressable
        onPress={isOne ? onRemove : onDecrease}
        accessibilityRole="button"
        accessibilityLabel={isOne ? "Remove item" : "Decrease quantity"}
        className="h-[44px] w-[44px] items-center justify-center"
      >
        <Icon
          name={isOne ? "trash" : "minus"}
          size={20}
          color={isOne ? colors.danger : colors.ink}
        />
      </Pressable>

      <AppText variant="bodyStrong" className="w-6 text-center">
        {quantity}
      </AppText>

      <Pressable
        onPress={onIncrease}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        className="h-[44px] w-[44px] items-center justify-center"
      >
        <Icon name="plus" size={20} color={colors.brandDark} />
      </Pressable>
    </View>
  );
}
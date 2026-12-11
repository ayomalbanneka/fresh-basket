import AppText from "@/components/AppText";
import { art } from "@/data/art";
import { Image, View } from "react-native";

type Props = { headline: string; code: string };

export default function PromoBanner({ headline, code }: Props) {
  return (
    <View className="flex-row items-center gap-4 rounded-xl bg-brand p-5">
      <View className="flex-1 gap-3">
        <AppText variant="h3" tone="onBrand">
          {headline}
        </AppText>
        <View className="h-[44px] justify-center self-start rounded-full bg-canvas px-4">
          <AppText variant="buttonSmall" tone="brand">
            Code {code}
          </AppText>
        </View>
      </View>

      <View className="h-[112px] w-[112px] items-center justify-center rounded-full bg-brand-pressed">
        <Image source={art.carrot} className="h-20 w-20" resizeMode="contain" />
      </View>
    </View>
  );
}
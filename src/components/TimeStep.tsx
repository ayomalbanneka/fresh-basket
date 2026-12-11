import AppText from "@/components/AppText";
import Icon from "@/components/Icon";
import { colors } from "@/theme/colors";
import { View } from "react-native";

export type StepState = "done" | "current" | "upcoming" | "cancelled";

type Props = {
  label: string;
  caption: string;
  state: StepState;
  last?: boolean;
};

function Marker({ state }: { state: StepState }) {
  if (state === "done") {
    return (
      <View className="h-6 w-6 items-center justify-center rounded-full bg-brand">
        <Icon name="check" size={14} color={colors.white} strokeWidth={2.5} />
      </View>
    );
  }
  if (state === "cancelled") {
    return (
      <View className="h-6 w-6 items-center justify-center rounded-full bg-danger">
        <Icon name="close" size={14} color={colors.white} strokeWidth={2.5} />
      </View>
    );
  }
  if (state === "current") {
    return (
      <View className="h-6 w-6 items-center justify-center rounded-full border-2 border-brand bg-brand-tint">
        <View className="h-2 w-2 rounded-full bg-brand" />
      </View>
    );
  }
  return (
    <View className="h-6 w-6 rounded-full border-2 border-line-strong bg-canvas" />
  );
}

export default function TimelineStep({ label, caption, state, last = false }: Props) {
  return (
    <View className="flex-row gap-3">
      <View className="items-center">
        <Marker state={state} />
        {!last ? (
          <View
            className={`my-1 w-0.5 flex-1 ${state === "done" ? "bg-brand" : "bg-line"}`}
          />
        ) : null}
      </View>

      <View className={`flex-1 pt-0.5 ${last ? "" : "pb-[18px]"}`}>
        <AppText
          variant="bodyStrong"
          tone={
            state === "upcoming"
              ? "secondary"
              : state === "cancelled"
                ? "danger"
                : "primary"
          }
        >
          {label}
        </AppText>
        <AppText variant="caption" tone="secondary">
          {caption}
        </AppText>
      </View>
    </View>
  );
}
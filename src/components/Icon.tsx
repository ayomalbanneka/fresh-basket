import { colors } from "@/theme/colors";
import {
    Add01Icon,
    ArrowDown01Icon,
    ArrowRight01Icon,
    Cancel01Icon,
    Delete02Icon,
    HeartIcon,
    Home01Icon,
    Invoice01Icon,
    MinusSignIcon,
    NotificationIcon,
    Search01Icon,
    Settings01Icon,
    ShoppingBag01Icon,
    Tick02Icon,
    UserIcon
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";

const icons = {
    home: Home01Icon,
    user: UserIcon,
    search: Search01Icon,
    plus: Add01Icon,
    trash: Delete02Icon,
    check: Tick02Icon,
    chevRight: ArrowRight01Icon,
    chevDown: ArrowDown01Icon,
    close: Cancel01Icon,
    bell: NotificationIcon,
    settings: Settings01Icon,
    minus: MinusSignIcon,
    heart: HeartIcon,
    bag: ShoppingBag01Icon,
    receipt: Invoice01Icon,
} as const;

export type IconName = keyof typeof icons;

type Props = {
    name: IconName;
    size?: number;
    color?: string;
    strokeWidth?: number;
};

export default function Icon({
    name,
    size = 24,
    color = colors.ink,
    strokeWidth = 1.5,
}: Props) {
    return (
        <HugeiconsIcon
            icon={icons[name]}
            size={size}
            color={color}
            strokeWidth={strokeWidth}
        />
    );
}
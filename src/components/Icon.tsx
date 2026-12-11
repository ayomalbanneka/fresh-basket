import { colors } from "@/theme/colors";
import {
    Add01Icon,
    ArrowDown01Icon,
    ArrowLeft01Icon,
    ArrowRight01Icon,
    ArrowUpLeft01Icon,
    Cancel01Icon,
    Clock01Icon,
    CreditCardIcon,
    Delete02Icon,
    DeliveryTruck01Icon,
    HeartIcon,
    HelpCircleIcon,
    Home01Icon,
    Invoice01Icon,
    Location01Icon,
    Logout01Icon,
    MinusSignIcon,
    NotificationIcon,
    Payment01Icon,
    Search01Icon,
    Settings01Icon,
    ShoppingBag01Icon,
    SlidersHorizontalIcon,
    Tag01Icon,
    Tick02Icon,
    UserIcon,
    WifiOff01Icon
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
    pin: Location01Icon,
    chevLeft: ArrowLeft01Icon,
    sliders: SlidersHorizontalIcon,
    truck: DeliveryTruck01Icon,
    tag: Tag01Icon,
    card: CreditCardIcon,
    cash: Payment01Icon,
    logout: Logout01Icon,
    help: HelpCircleIcon,
    clock: Clock01Icon,
    upLeft: ArrowUpLeft01Icon,
      wifiOff: WifiOff01Icon,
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
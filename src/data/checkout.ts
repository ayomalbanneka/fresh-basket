export const deliveryAddress = {
  label: "Home",
  line: "24 Garden Lane, Apt 3B",
};

export type Slot = { id: string; label: string; eta: string };

export const slots: Slot[] = [
  { id: "today-evening", label: "Today 6–8 PM", eta: "today, 6:00 to 8:00 PM" },
  { id: "tomorrow-morning", label: "Tomorrow 9–11 AM", eta: "tomorrow, 9:00 to 11:00 AM" },
  { id: "tomorrow-evening", label: "Tomorrow 6–8 PM", eta: "tomorrow, 6:00 to 8:00 PM" },
];

export const payments = [
  { id: "card", icon: "card", title: "Visa ending 4417", subtitle: "Expires 08/28" },
  { id: "cash", icon: "cash", title: "Cash on delivery", subtitle: "Pay the rider" },
] as const;
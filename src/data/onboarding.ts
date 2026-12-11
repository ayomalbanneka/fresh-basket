import type { ArtKey } from "@/data/art";

export type OnboardingPage = {
  title: string;
  description: string;
  art: ArtKey[];
};

export const onboardingPages: OnboardingPage[] = [
  {
    title: "Fresh groceries, at your door",
    description:
      "Pick what you need, choose a delivery slot and follow your order from packing to your doorstep.",
    art: ["apple", "banana", "avocado", "carrot", "bread", "orange"],
  },
  {
    title: "Choose a time that suits you",
    description:
      "Book a delivery slot for today or tomorrow, so your groceries arrive when you are home.",
    art: ["milk", "eggs", "tomato", "broccoli", "orange", "banana"],
  },
  {
    title: "Follow your order",
    description:
      "See when it is packed, shipped and on its way, from the first tap to your front door.",
    art: ["bread", "avocado", "apple", "carrot", "milk", "tomato"],
  },
];
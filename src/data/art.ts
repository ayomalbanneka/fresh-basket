export const art = {
  apple: require("../../assets/products/Apple.png"),
  banana: require("../../assets/products/Banana.png"),
  avocado: require("../../assets/products/Avocado.png"),
  carrot: require("../../assets/products/Carrot.png"),
  milk: require("../../assets/products/Milk.png"),
  bread: require("../../assets/products/Bread.png"),
  eggs: require("../../assets/products/Eggs.png"),
  tomato: require("../../assets/products/Tomato.png"),
  broccoli: require("../../assets/products/Broccoli.png"),
  orange: require("../../assets/products/Orange.png"),
} as const;

export type ArtKey = keyof typeof art;
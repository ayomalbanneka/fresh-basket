export type Detail = {
  rating: number;
  reviews: number;
  tags: string[];
  description: string;
  sizes: string[];
};

export const details: Record<string, Detail> = {
  apples: {
    rating: 4.8,
    reviews: 212,
    tags: ["Fuji", "per kg"],
    description:
      "Crisp, sweet Fuji apples picked this week. Great for snacking, baking or slicing into lunchboxes.",
    sizes: ["500 g", "1 kg", "2 kg"],
  },
  bananas: {
    rating: 4.6,
    reviews: 158,
    tags: ["Ripe today", "per bunch"],
    description:
      "Soft, sweet bananas ready to eat now. Good on their own, in porridge or blended into a smoothie.",
    sizes: ["3 pcs", "6 pcs", "12 pcs"],
  },
  avocados: {
    rating: 4.7,
    reviews: 96,
    tags: ["Hass", "per pack"],
    description:
      "Creamy Hass avocados, ripe enough for toast tonight. Keep any spare ones in the fridge to slow them down.",
    sizes: ["1 pc", "2 pcs", "4 pcs"],
  },
  oranges: {
    rating: 4.5,
    reviews: 73,
    tags: ["Valencia", "per kg"],
    description:
      "Juicy Valencia oranges with thin skins. They peel easily and squeeze well.",
    sizes: ["500 g", "1 kg", "2 kg"],
  },
  carrots: {
    rating: 4.4,
    reviews: 61,
    tags: ["Loose", "per kg"],
    description:
      "Sweet, crunchy carrots, washed and ready to chop. Roast them, grate them or just eat them with a dip.",
    sizes: ["250 g", "500 g", "1 kg"],
  },
  tomatoes: {
    rating: 4.6,
    reviews: 104,
    tags: ["Vine", "per kg"],
    description:
      "Vine-ripened tomatoes with real flavour. Best at room temperature, never straight from the fridge.",
    sizes: ["250 g", "500 g", "1 kg"],
  },
  broccoli: {
    rating: 4.3,
    reviews: 48,
    tags: ["Fresh head", "each"],
    description:
      "A firm, dark green head of broccoli. Steam it for four minutes and it keeps its bite.",
    sizes: ["1 pc", "2 pcs"],
  },
  milk: {
    rating: 4.8,
    reviews: 187,
    tags: ["Whole", "per bottle"],
    description:
      "Fresh whole milk, bottled this morning. Full flavour for tea, cereal and cooking.",
    sizes: ["500 ml", "1 L", "2 L"],
  },
  eggs: {
    rating: 4.7,
    reviews: 142,
    tags: ["Free range", "per box"],
    description:
      "Free range eggs with deep yellow yolks. Boil, scramble or bake with them.",
    sizes: ["6 pcs", "12 pcs", "24 pcs"],
  },
  bread: {
    rating: 4.9,
    reviews: 233,
    tags: ["Sourdough", "per loaf"],
    description:
      "A slow-fermented sourdough with a crisp crust and a chewy middle. Baked daily.",
    sizes: ["200 g", "400 g", "800 g"],
  },
};
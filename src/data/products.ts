import type { ArtKey } from "@/data/art";


export type Category = | "Fruit" | "Vegetables" | "Dairy" | "Meat" | "Pantry" | "Drinks";

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  category: Category;
  art?: ArtKey;
  image?: string;
  inStock: boolean;
  organic?: boolean;
  rating?: number;
  reviews?: number;
  tags?: string[];
  description?: string;
  sizes?: string[];
};

export const categories: Category[] = [
  "Fruit",
  "Vegetables",
  "Dairy",
  "Meat",
  "Pantry",
  "Drinks",
];

export type Group = { id: string, title: string, categories: Category[] };

export const groups: Group[] = [
  { id: "produce", title: "Fruit & Veg", categories: ["Fruit", "Vegetables"] },
  { id: "dairy", title: "Dairy", categories: ["Dairy"] },
  { id: "meat", title: "Meat & Fish", categories: ["Meat"] },
  { id: "pantry", title: "Pantry", categories: ["Pantry"] },
  { id: "drinks", title: "Drinks", categories: ["Drinks"] },
];

export const groupById = (id?: string) => groups.find((g) => g.id === id);

export const groupOf = (category: Category) =>
  groups.find((g) => g.categories.includes(category)) ?? groups[0];
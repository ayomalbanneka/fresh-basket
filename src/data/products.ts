import type { ArtKey } from "@/data/art";

export type Category = "Fruit" | "Vegetables" | "Dairy" | "Bakery" | "Meat";

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  category: Category;
  art: ArtKey;
  inStock: boolean;
};

export const categories: Category[] = [
  "Fruit",
  "Vegetables",
  "Dairy",
  "Bakery",
  "Meat",
];

export const products: Product[] = [
  { id: "apples", name: "Fresh Apples", unit: "1 kg", price: 3.2, category: "Fruit", art: "apple", inStock: true },
  { id: "bananas", name: "Bananas", unit: "6 pcs", price: 1.8, category: "Fruit", art: "banana", inStock: true },
  { id: "avocados", name: "Avocados", unit: "2 pcs", price: 4.5, category: "Fruit", art: "avocado", inStock: true },
  { id: "oranges", name: "Oranges", unit: "1 kg", price: 3.8, category: "Fruit", art: "orange", inStock: true },
  { id: "carrots", name: "Carrots", unit: "500 g", price: 1.4, category: "Vegetables", art: "carrot", inStock: true },
  { id: "tomatoes", name: "Tomatoes", unit: "500 g", price: 2.6, category: "Vegetables", art: "tomato", inStock: true },
  { id: "broccoli", name: "Broccoli", unit: "1 pc", price: 2.1, category: "Vegetables", art: "broccoli", inStock: false },
  { id: "milk", name: "Whole Milk", unit: "1 L", price: 1.9, category: "Dairy", art: "milk", inStock: true },
  { id: "eggs", name: "Eggs", unit: "12 pcs", price: 4.2, category: "Dairy", art: "eggs", inStock: true },
  { id: "bread", name: "Sourdough Bread", unit: "400 g", price: 3.5, category: "Bakery", art: "bread", inStock: true },
];

export const productById = (id: string) => products.find((p) => p.id === id);
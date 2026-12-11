import type { Product } from "@/data/products";

export type SortKey = "popular" | "lowest" | "highest" | "name";

export const sortKeys: SortKey[] = ["popular", "lowest", "highest", "name"];

export const sortLabels: Record<SortKey, string> = {
    popular: "Popular",
    lowest: "Lowest price",
    highest: "Highest price",
    name: "A to Z",
};

export function sortProducts(items: Product[], key: SortKey): Product[] {
    const copy = [...items];
    switch (key) {
        case "lowest":
            return copy.sort((a, b) => a.price - b.price);
        case "highest":
            return copy.sort((a, b) => b.price - a.price);
        case "name":
            return copy.sort((a, b) => a.name.localeCompare(b.name));
        default:
            return copy;
    }
}
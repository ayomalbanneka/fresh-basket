import { categories, type Product } from "@/data/products";

const clean = (s: string) => s.trim().toLowerCase();

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function searchProducts(products: Product[], query: string): Product[] {
  const q = clean(query);
  if (!q) return [];
  const tokens = q.split(/\s+/);

  return products
    .flatMap((p) => {
      const name = p.name.toLowerCase();
      const haystack = `${name} ${p.category.toLowerCase()}`;
      if (!tokens.every((t) => haystack.includes(t))) return [];
      const score = name.startsWith(q) ? 0 : name.includes(q) ? 1 : 2;
      return [{ p, score }];
    })
    .sort((a, b) => a.score - b.score)
    .map((x) => x.p);
}

const skipWords = ["fresh", "whole"];

export function suggest(products: Product[], query: string, limit = 4): string[] {
  const q = clean(query);
  if (!q) return [];

  const vocabulary = Array.from(
    new Set([
      ...products.flatMap((p) => {
        const name = p.name.toLowerCase();
        return [name, ...name.split(" ").filter((w) => !skipWords.includes(w))];
      }),
      ...categories.map((c) => c.toLowerCase()),
    ]),
  ).filter((t) => t.length > 2);

  return vocabulary
    .filter((t) => t.includes(q) && t !== q)
    .sort(
      (a, b) =>
        Number(b.startsWith(q)) - Number(a.startsWith(q)) || a.localeCompare(b),
    )
    .slice(0, limit);
}
import type { Product } from "@/data/products";
import { fetchProducts } from "@/services/products";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";

const none: Product[] = [];

export function useProducts() {
  return useQuery({ queryKey: ["products"], queryFn: fetchProducts });
}

export function useCatalog(): Product[] {
  return useProducts().data ?? none;
}

export function useProductLookup() {
  const items = useCatalog();
  const byId = useMemo(() => new Map(items.map((p) => [p.id, p])), [items]);
  return useCallback((id?: string) => (id ? byId.get(id) : undefined), [byId]);
}
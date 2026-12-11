import { art } from "@/data/art";
import type { Category, Product } from "@/data/products";
import { supabase } from "@/lib/Supabase";

type ProductRow = {
    id: string;
    name: string;
    unit: string;
    price: number | string;
    category: string;
    art: string | null;
    image: string | null;
    in_stock: boolean;
    organic: boolean;
    rating: number | string | null;
    review_count: number;
    tags: string[];
    description: string;
    sizes: string[];
};

function toProduct(row: ProductRow): Product {
    return {
        id: row.id,
        name: row.name,
        unit: row.unit,
        price: Number(row.price),
        category: row.category as Category,
        art: row.art && row.art in art ? (row.art as NonNullable<Product["art"]>) : undefined,
        image: row.image ?? undefined,
        inStock: row.in_stock,
        organic: row.organic,
        rating: row.rating === null ? undefined : Number(row.rating),
        reviews: row.review_count,
        tags: row.tags,
        description: row.description,
        sizes: row.sizes,
    };
}

export async function fetchProducts(): Promise<Product[]> {
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("sort_order");
    if (error) throw error;
    return (data as ProductRow[]).map(toProduct);
}
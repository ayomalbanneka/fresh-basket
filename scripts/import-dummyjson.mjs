import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const USD_TO_LKR = 320;
const SOURCE = "https://dummyjson.com/products/category/groceries?limit=0";
const SKIP = /\b(cat|dog) food\b/i;

// Every rule is [regex, result]. First match wins, so order matters.
const categoryRules = [
  [/beef|chicken|fish|steak|meat|mutton|lamb|pork|sausage/i, "Meat"],
  [/milk|egg|cheese|butter|yogh?urt|cream/i, "Dairy"],
  [/juice|\bwater\b|soft drink|cola|coffee|\btea\b|nescafe|drink/i, "Drinks"],
  [/apple|kiwi|lemon|mulberr|strawberr|banana|orange|mango|grape|berry/i, "Fruit"],
  [/cucumber|pepper|chili|chilli|onion|potato|tomato|carrot|broccoli|cabbage/i, "Vegetables"],
];

const unitRules = [
  [/milk|juice|\boil\b|soft drink|cola/i, "1 L"],
  [/\bwater\b/i, "1.5 L"],
  [/egg/i, "12 pcs"],
  [/\brice\b/i, "5 kg"],
  [/honey|ice cream|powder|coffee/i, "500 g"],
  [/beef|chicken|fish|steak|meat/i, "500 g"],
  [/apple|potato|onion|orange/i, "1 kg"],
  [/kiwi|lemon|mulberr|strawberr|pepper|chili|chilli|cucumber/i, "500 g"],
];

const sizeSets = {
  "1 kg": ["500 g", "1 kg", "2 kg"],
  "500 g": ["250 g", "500 g", "1 kg"],
  "5 kg": ["1 kg", "5 kg", "10 kg"],
  "1 L": ["500 ml", "1 L", "2 L"],
  "1.5 L": ["500 ml", "1.5 L", "2 L"],
  "12 pcs": ["6 pcs", "12 pcs", "24 pcs"],
};

const pick = (rules, text, fallback) => {
  for (const [re, result] of rules) {
    if (re.test(text)) return result;
  }
  return fallback;
};

const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const arr = (a) =>
  a.length ? `array[${a.map(q).join(",")}]::text[]` : `'{}'::text[]`;

const res = await fetch(SOURCE);
if (!res.ok) throw new Error(`DummyJSON returned ${res.status}`);
const { products } = await res.json();

const kept = products.filter((p) => !SKIP.test(p.title));
const counts = {};

const rows = kept.map((p, i) => {
  const text = `${p.title} ${(p.tags ?? []).join(" ")}`;
  const category = pick(categoryRules, text, "Pantry");
  const unit = pick(unitRules, text, "1 pc");
  const price = Math.round((p.price * USD_TO_LKR) / 10) * 10;
  const inStock = p.availabilityStatus !== "Out of Stock" && p.stock > 0;
  const organic = /organic/i.test(`${text} ${p.description}`);
  const rating = Math.round((p.rating ?? 0) * 10) / 10;
  const reviews = p.reviews?.length ?? 0;
  const tags = [p.brand, ...(p.tags ?? [])].filter(Boolean).slice(0, 2);
  const image = p.thumbnail ?? p.images?.[0] ?? "";
  counts[category] = (counts[category] ?? 0) + 1;

  return `(${q(String(p.id))},${q(p.title)},${q(unit)},${price},${q(category)},null,${inStock},${organic},${rating},${reviews},${arr(tags)},${q(p.description ?? "")},${arr(sizeSets[unit] ?? [unit])},${q(image)},${i + 1})`;
});

const sql = `delete from public.products;

insert into public.products
  (id, name, unit, price, category, art, in_stock, organic, rating, review_count, tags, description, sizes, image, sort_order)
values
${rows.join(",\n")};
`;

const out = join(dirname(fileURLToPath(import.meta.url)), "seed-products.sql");
writeFileSync(out, sql);

console.log(`Wrote ${rows.length} products (skipped ${products.length - kept.length} pet food items)`);
console.table(counts);
console.log(out);
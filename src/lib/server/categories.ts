import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { defaultCategories, type Category, type Product } from "@/lib/products";
import { getProducts } from "./catalog";
import { collections, type CategoryDoc } from "./db";

export const CATEGORIES_TAG = "categories";

/** Visible categories in the admin's order. Cached; admin edits call updateTag(CATEGORIES_TAG). */
export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CATEGORIES_TAG);
  const { categories } = await collections();
  const docs = await categories.find().sort({ position: 1, createdAt: 1 }).toArray();
  if (!docs.length) return defaultCategories; // until the admin saves its own
  return docs.filter((c) => c.active).map((c) => ({ slug: c.slug, name: c.name, blurb: c.blurb || "", image: c.image || undefined }));
}

export async function getCategory(slug: string) {
  return (await getCategories()).find((c) => c.slug === slug);
}

export type ShopCategory = Category & { count: number; cover: Product };

/** Categories to list on the shop: visible ones with something to sell. Empty ones stay out of menus. */
export async function getShopCategories(): Promise<ShopCategory[]> {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  return categories.flatMap((c) => {
    const own = products.filter((p) => p.category === c.slug);
    return own.length ? [{ ...c, count: own.length, cover: own.find((p) => p.bestseller) ?? own[0] }] : [];
  });
}

/** Just what menus and filters need, safe to hand to client components. */
export async function getCategoryLinks() {
  return (await getShopCategories()).map(({ slug, name }) => ({ slug, name }));
}

/** Every category, hidden ones too. Admin only. Saves the starting categories the first time. */
export async function getAdminCategories(): Promise<CategoryDoc[]> {
  const { categories } = await collections();
  const read = () => categories.find().sort({ position: 1, createdAt: 1 }).toArray();
  const docs = await read();
  if (docs.length) return docs;
  const now = new Date();
  await categories.bulkWrite(
    defaultCategories.map((c, i) => ({
      updateOne: { filter: { slug: c.slug }, update: { $setOnInsert: { ...c, position: i + 1, active: true, createdAt: now, updatedAt: now } }, upsert: true },
    })),
  );
  return read();
}

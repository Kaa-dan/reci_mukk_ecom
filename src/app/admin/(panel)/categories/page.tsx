import Link from "next/link";
import { moveCategory } from "@/app/admin/actions";
import { Badge, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { getAdminCategories } from "@/lib/server/catalog";
import { collections } from "@/lib/server/db";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  await requireAdmin();
  const list = await getAdminCategories();
  const { products } = await collections();
  const rows = await products.aggregate<{ _id: string; n: number }>([{ $group: { _id: "$category", n: { $sum: 1 } } }]).toArray();
  const counts = new Map(rows.map((r) => [r._id, r.n]));
  const stray = rows.filter((r) => !list.some((c) => c.slug === r._id)).reduce((n, r) => n + r.n, 0);
  const small = "flex h-9 min-w-9 items-center justify-center rounded-xl border border-line bg-white px-2 text-xs hover:border-ink disabled:opacity-30";

  return (
    <>
      <PageTitle action={<Link href="/admin/categories/new" className="btn btn-dark">Add category</Link>}>Categories</PageTitle>
      <p className="mb-5 text-sm text-muted">Menus and the home page follow this order.</p>
      {stray > 0 && (
        <p className="mb-5 rounded-xl border border-line bg-amber-100 p-4 text-sm text-amber-900">
          {stray} {stray === 1 ? "product has" : "products have"} no category. Look for “Not set” in <Link href="/admin/products" className="underline underline-offset-4">Products</Link>.
        </p>
      )}
      <ul className="divide-y divide-line rounded-xl border border-line bg-white">
        {list.map((c, i) => {
          const id = c._id.toHexString();
          const n = counts.get(c.slug) ?? 0;
          return (
            <li key={id} className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
              <div className="min-w-0 flex-1">
                <Link href={`/admin/categories/${id}`} className="font-display text-lg leading-tight hover:underline">{c.name}</Link>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                  {c.active ? <Badge tone="green">Live</Badge> : <Badge>Hidden</Badge>}
                  <span>{n} {n === 1 ? "product" : "products"}</span>
                  <span className="max-sm:hidden">{c.blurb}</span>
                </p>
              </div>
              {(["up", "down"] as const).map((dir) => (
                <form key={dir} action={moveCategory}>
                  <input type="hidden" name="id" value={id} />
                  <input type="hidden" name="dir" value={dir} />
                  <button type="submit" className={small} disabled={dir === "up" ? i === 0 : i === list.length - 1} aria-label={`Move ${c.name} ${dir}`}>{dir === "up" ? "↑" : "↓"}</button>
                </form>
              ))}
              <Link href={`/admin/categories/${id}`} className={small} aria-label={`Edit ${c.name}`}>Edit</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

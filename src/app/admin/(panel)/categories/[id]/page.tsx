import { notFound } from "next/navigation";
import { CategoryForm, DeleteCategoryForm } from "@/components/admin/CategoryForms";
import { PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { getAdminCategories } from "@/lib/server/catalog";
import { collections } from "@/lib/server/db";

export const metadata = { title: "Edit category" };

export default async function EditCategoryPage({ params }: PageProps<"/admin/categories/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const list = await getAdminCategories();
  const c = list.find((x) => x._id.toHexString() === id);
  if (!c) notFound();
  const { products } = await collections();
  const count = await products.countDocuments({ category: c.slug });
  return (
    <>
      <PageTitle back={{ href: "/admin/categories", label: "Categories" }}>{c.name}</PageTitle>
      <CategoryForm category={{ id, slug: c.slug, name: c.name, blurb: c.blurb, image: c.image, active: c.active }} />
      <DeleteCategoryForm id={id} name={c.name} count={count} others={list.filter((x) => x !== c).map(({ slug, name }) => ({ slug, name }))} />
    </>
  );
}

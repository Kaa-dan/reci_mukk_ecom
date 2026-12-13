import { ProductForm } from "@/components/admin/ProductForm";
import { PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { getAdminCategories } from "@/lib/server/categories";

export const metadata = { title: "New product" };

export default async function NewProductPage() {
  await requireAdmin();
  const categories = (await getAdminCategories()).map(({ slug, name, active }) => ({ slug, name, active }));
  return (
    <>
      <PageTitle back={{ href: "/admin/products", label: "Products" }}>New product</PageTitle>
      <ProductForm categories={categories} />
    </>
  );
}

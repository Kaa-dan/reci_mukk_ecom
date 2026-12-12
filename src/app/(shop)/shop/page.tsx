import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionFromUrl, CollectionView } from "@/components/CollectionView";
import { getProducts } from "@/lib/server/catalog";

export const metadata: Metadata = {
  title: "Shop all gadgets",
  description: "Earbuds, headphones, watches, chargers, smart home and desk gear.",
};

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-10 sm:px-8 sm:pt-20">
      <header className="fade-up mb-7 sm:mb-9">
        <h1 className="font-display text-[2.75rem] leading-none sm:text-7xl">Shop all</h1>
        <p className="mt-4 max-w-md text-muted">Filter by price or connection to find the right one.</p>
      </header>
      {/* Filters come from the URL; the fallback is the full, unfiltered list */}
      <Suspense fallback={<CollectionView products={products} />}>
        <CollectionFromUrl products={products} />
      </Suspense>
    </div>
  );
}

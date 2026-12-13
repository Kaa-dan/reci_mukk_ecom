import type { Metadata } from "next";
import Link from "next/link";
import { ProductArt } from "@/components/ProductArt";
import { getProducts } from "@/lib/server/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `What ${site.name} sells and how we choose it.`,
};

// Replace this copy with your own story.
export default async function AboutPage() {
  const products = await getProducts();
  const product = products.find((p) => p.category === "headsets") ?? products[0];
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-6 sm:px-8 sm:pt-12">
      <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-mist sm:aspect-[16/10] lg:aspect-square" style={{ background: product?.tint }}>
          {product && <ProductArt product={product} sizes="(min-width: 1024px) 50vw, 100vw" />}
        </div>
        <div className="max-w-xl">
          <h1 className="font-display text-[2.6rem] leading-[1.02] sm:text-6xl">Gadgets you&apos;ll use every day</h1>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>{site.name} is a gadget shop for the things you reach for daily: what you listen on, talk into, charge with and wear.</p>
            <p>Most gadget pages bury the useful part. Ours start with it. You see the battery life, the ports and what it works with, then decide.</p>
            <p>We also <Link href="/mobile-service" className="text-ink underline underline-offset-4">repair mobiles</Link> and <Link href="/sell-scrap-mobile" className="text-ink underline underline-offset-4">buy scrap ones</Link>, working or not.</p>
          </div>
          <Link href="/shop" className="btn btn-dark mt-8 max-sm:w-full">Shop all gadgets</Link>
        </div>
      </div>
    </div>
  );
}

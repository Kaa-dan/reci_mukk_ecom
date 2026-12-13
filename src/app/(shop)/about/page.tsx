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
    <div className="mx-auto max-w-7xl px-5 pb-10 sm:px-6 sm:pt-14">
      <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
        <div className="relative -mx-5 aspect-[4/5] overflow-hidden sm:mx-0 sm:aspect-[16/10] lg:aspect-[4/5]">
          {product && <ProductArt product={product} sizes="(min-width: 1024px) 50vw, 100vw" />}
        </div>
        <div className="max-w-xl">
          <p className="eyebrow">About us</p>
          <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] sm:text-6xl sm:leading-tight">
            Gadgets you&apos;ll use every day
          </h1>
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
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

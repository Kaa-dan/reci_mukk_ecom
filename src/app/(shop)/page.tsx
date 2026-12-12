import Link from "next/link";
import { TabbedCarousel } from "@/components/Carousel";
import { HeroBanners } from "@/components/HeroBanners";
import { Icon } from "@/components/Icon";
import { ProductArt } from "@/components/ProductArt";
import { ProductRow } from "@/components/ProductCard";
import { Promises } from "@/components/Promises";
import { categories, type Product } from "@/lib/products";
import { getProducts } from "@/lib/server/catalog";
import { getStorefrontContent } from "@/lib/server/content";
import { formatPrice } from "@/lib/site";

const wrap = "mx-auto max-w-[90rem] px-5 sm:px-8";
const h2 = "font-display text-[2rem] leading-[1.05] sm:text-5xl";

/** A product tile in the hero: the artwork, with its name and price on the tile. */
function HeroTile({ product, className = "", sizes }: { product: Product; className?: string; sizes: string }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group relative block overflow-hidden rounded-3xl ${className}`}
      style={{ background: product.tint }}
    >
      <div className="absolute inset-x-0 bottom-12 top-0 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]">
        <ProductArt product={product} sizes={sizes} priority />
      </div>
      <p className="absolute inset-x-2 bottom-2 flex items-baseline justify-between gap-3 rounded-2xl bg-paper/90 px-3.5 py-2.5 text-sm">
        <span className="truncate font-medium">{product.name}</span>
        <span className="shrink-0 text-muted max-sm:hidden">{formatPrice(product.price)}</span>
      </p>
    </Link>
  );
}

export default async function Home() {
  const [all, { hero }] = await Promise.all([getProducts(), getStorefrontContent()]);
  const bestsellers = all.filter((p) => p.bestseller);
  const newIn = [...all.filter((p) => p.isNew), ...all.filter((p) => !p.isNew)].slice(0, 8);
  const under = all.filter((p) => p.price < 2000);

  // One product from each of three categories, bestsellers first.
  const tiles: Product[] = [];
  for (const p of [...bestsellers, ...all]) {
    if (tiles.length < 3 && !tiles.some((t) => t.category === p.category)) tiles.push(p);
  }
  // The spec sheet shows a real product, so the numbers are always true to the catalogue.
  const spec = all.find((p) => p.category === "charging" && p.details.length > 2) ?? all.find((p) => p.details.length > 2);

  return (
    <>
      {/* Hero: banners from the admin when there are any, otherwise product tiles */}
      {hero.length ? (
        <HeroBanners banners={hero} />
      ) : (
        <section className={`${wrap} grid gap-8 pt-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12 lg:pt-8`}>
          <div className="fade-up">
            <h1 className="font-display text-[2.9rem] leading-[0.98] sm:text-7xl xl:text-[5.5rem]">
              Good gadgets.
              <br />
              No guesswork.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted sm:mt-6">
              Audio, wearables, chargers and desk gear, with the specs that matter listed first.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
              <Link href="/shop" className="btn btn-dark max-sm:flex-1">Shop all gadgets</Link>
              <Link href="/shop?edit=bestsellers" className="btn btn-outline max-sm:flex-1">Bestsellers</Link>
            </div>
          </div>
          {tiles.length === 3 && (
            <div className="grid h-[26rem] grid-cols-2 grid-rows-2 gap-3 sm:h-[34rem] sm:gap-4 lg:h-[min(calc(100svh-9.5rem),44rem)] lg:min-h-[32rem]">
              <HeroTile product={tiles[0]} className="row-span-2" sizes="(min-width: 1024px) 28vw, 50vw" />
              <HeroTile product={tiles[1]} sizes="(min-width: 1024px) 28vw, 50vw" />
              <HeroTile product={tiles[2]} sizes="(min-width: 1024px) 28vw, 50vw" />
            </div>
          )}
        </section>
      )}

      {/* Categories */}
      <section className={`reveal ${wrap} pt-16 sm:pt-24`}>
        <h2 className={h2}>Shop by category</h2>
        <ul className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {categories.map((c, n) => {
            const items = all.filter((p) => p.category === c.slug);
            const cover = items.find((p) => !tiles.includes(p)) ?? items[0];
            return (
              <li key={c.slug} className={n === categories.length - 1 ? "max-sm:col-span-2" : ""}>
                <Link href={`/collections/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-mist">
                  <div className={`relative overflow-hidden ${n === categories.length - 1 ? "aspect-[2/1] sm:aspect-square" : "aspect-square"}`} style={{ background: cover?.tint }}>
                    <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.06]">
                      {cover && <ProductArt product={cover} sizes="(min-width: 1024px) 18vw, 50vw" />}
                    </div>
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-2 p-4">
                    <div>
                      <h3 className="font-display text-lg leading-tight">{c.name}</h3>
                      <p className="mt-1 text-sm leading-snug text-muted max-sm:hidden">{c.blurb}</p>
                    </div>
                    <Icon name="arrow" className="mt-0.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Product tabs */}
      <section className={`reveal ${wrap} pt-16 sm:pt-24`}>
        <TabbedCarousel
          tabs={[
            { label: "Bestsellers", content: <ProductRow products={bestsellers} /> },
            { label: "New in", content: <ProductRow products={newIn} /> },
            { label: `Under ${formatPrice(2000)}`, content: <ProductRow products={under} /> },
          ].filter((t) => t.content.props.products.length)}
        />
      </section>

      {/* Spec sheet for one product */}
      {spec && (
        <section className={`reveal ${wrap} pt-16 sm:pt-24`}>
          <div className="grid overflow-hidden rounded-3xl bg-ink text-paper lg:grid-cols-2">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]" style={{ background: spec.tint }}>
              <ProductArt product={spec} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
              <h2 className={h2}>{spec.name}</h2>
              <p className="mt-4 max-w-md leading-relaxed text-paper/75">{spec.description}</p>
              <ul className="mt-8 divide-y divide-paper/15 border-y border-paper/15">
                {spec.details.map((d) => <li key={d} className="py-3.5">{d}</li>)}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link href={`/products/${spec.slug}`} className="btn btn-light">View product</Link>
                <span className="text-lg">{formatPrice(spec.price)}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={`reveal ${wrap} pt-16 sm:pt-24`}>
        <h2 className={`${h2} mb-7 sm:mb-9`}>Buying from us</h2>
        <Promises />
      </section>
    </>
  );
}

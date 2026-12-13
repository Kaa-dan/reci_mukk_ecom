import Image from "next/image";
import Link from "next/link";
import { TabbedCarousel } from "@/components/Carousel";
import { HeroBanners } from "@/components/HeroBanners";
import { Icon } from "@/components/Icon";
import { ProductArt } from "@/components/ProductArt";
import { ProductRow } from "@/components/ProductCard";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import type { Product } from "@/lib/products";
import { getCategories, getProducts } from "@/lib/server/catalog";
import { getStorefrontContent } from "@/lib/server/content";
import { promises } from "@/lib/site";
import { scrapMessage } from "@/lib/whatsapp";

function SectionHead({ eyebrow, title, link }: { eyebrow: string; title: string; link?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-col items-center text-center sm:mb-10">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-[2.1rem] font-normal leading-tight sm:text-5xl">{title}</h2>
      {link && (
        <Link href={link.href} className="link-u link-u-on mt-5 text-[0.7rem] uppercase tracking-[0.2em]">
          {link.label}
        </Link>
      )}
    </div>
  );
}

export default async function Home() {
  const [all, categories, { hero }] = await Promise.all([getProducts(), getCategories(), getStorefrontContent()]);
  // A category with nothing to show would be an empty tile.
  const shown = categories.filter((c) => c.image || all.some((p) => p.category === c.slug));
  const bestsellers = all.filter((p) => p.bestseller);
  const newIn = [...all.filter((p) => p.isNew), ...all.filter((p) => !p.isNew)].slice(0, 8);
  const budget = all.filter((p) => p.price < 2000);
  const gallery = [...all].sort((a, b) => a.slug.localeCompare(b.slug)).slice(0, 6);

  // One product from each of three categories, bestsellers first.
  const heroItems: Product[] = [];
  for (const p of [...bestsellers, ...all]) {
    if (heroItems.length < 3 && !heroItems.some((t) => t.category === p.category)) heroItems.push(p);
  }
  // A real product, so the specs are always true to the catalogue.
  const spec = all.find((p) => p.category === "chargers" && p.details.length > 2) ?? all.find((p) => p.details.length > 2);

  return (
    <>
      {/* Hero: banners from the admin when there are any, otherwise the studio image */}
      {hero.length ? (
        <HeroBanners banners={hero} />
      ) : (
      <section className="relative isolate overflow-hidden bg-cream">
        <div className="relative flex aspect-[4/3] items-center sm:aspect-[16/10] lg:aspect-auto lg:h-[calc(100svh-7.25rem)] lg:max-h-[860px] lg:min-h-[560px] lg:justify-end">
          <div className="flex h-full w-full items-center justify-center px-2 lg:w-[60%] lg:px-8">
            {heroItems.map((p, i) => (
              <Link key={p.slug} href={`/products/${p.slug}`} aria-label={p.name} className={`relative block aspect-[4/5] shrink-0 ${i === 0 ? "order-2 z-10 w-[44%]" : i === 1 ? "order-1 -mr-[6%] w-[34%]" : "order-3 -ml-[6%] w-[34%]"}`}>
                <ProductArt product={p} bare priority sizes="(min-width: 1024px) 28vw, 45vw" />
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:items-center">
          <div className="mx-auto w-full max-w-[90rem] px-5 pb-12 pt-8 sm:px-8 lg:py-0">
            <div className="fade-up max-w-xl lg:pointer-events-auto lg:max-w-[38%]">
              <p className="eyebrow">
                <span className="whitespace-nowrap">Gadgets ·</span> <span className="whitespace-nowrap">Repairs ·</span>{" "}
                <span className="whitespace-nowrap">Scrap mobiles</span>
              </p>
              <h1 className="mt-4 font-serif text-[3rem] font-normal leading-[0.98] sm:text-7xl lg:mt-5 lg:text-6xl xl:text-[5rem]">
                Good gadgets.
                <br />
                <em className="text-gold-dark">No</em> guesswork.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg lg:mt-6">
                Earbuds, headsets, mics, speakers, chargers and watches, with the specs that matter listed first.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-9">
                <Link href="/shop" className="btn btn-dark max-sm:flex-1">
                  Shop <span className="max-sm:hidden">the collection</span><span className="sm:hidden">now</span>
                </Link>
                <Link href="/shop?edit=bestsellers" className="btn btn-outline max-sm:flex-1 lg:bg-ivory/40 lg:backdrop-blur-sm">Bestsellers</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Promise strip */}
      <section aria-label="Our promise" className="border-b border-line">
        <ul className="no-scrollbar mx-auto flex max-w-[90rem] snap-x gap-10 overflow-x-auto px-5 py-5 sm:px-8 lg:justify-between">
          {promises.map((p) => (
            <li key={p.title} className="flex shrink-0 snap-start items-center gap-3 text-[0.7rem] uppercase tracking-[0.18em]">
              <Icon name={p.icon} className="h-5 w-5 text-gold-dark" />
              {p.title}
            </li>
          ))}
        </ul>
      </section>

      {/* Categories */}
      <section className="reveal mx-auto max-w-[90rem] px-5 pt-16 sm:px-8 sm:pt-24">
        <SectionHead eyebrow="Shop by category" title="Find what you need" />
        <ul className={`no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:px-0 ${shown.length === 5 ? "lg:grid-cols-5" : shown.length === 6 ? "lg:grid-cols-6" : "lg:grid-cols-4"}`}>
          {shown.map((c) => {
            const cover = all.find((p) => p.category === c.slug && p.bestseller) ?? all.find((p) => p.category === c.slug);
            const count = all.filter((p) => p.category === c.slug).length;
            return (
              <li key={c.slug} className="w-[62%] shrink-0 snap-start sm:w-auto">
                <Link href={`/collections/${c.slug}`} className="group block">
                  <div className="img-fade relative aspect-[3/4] overflow-hidden bg-cream">
                    <div className="relative h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-lux)] group-hover:scale-[1.06]">
                      {c.image ? <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 25vw, 60vw" className="object-cover" /> : cover && <ProductArt product={cover} sizes="(min-width: 1024px) 25vw, 60vw" />}
                    </div>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <p className="font-serif text-2xl">{c.name}</p>
                    <span className="text-xs text-muted">{count}</span>
                  </div>
                  <p className="mt-1 flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-ink">
                    Shop now <Icon name="arrow" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Edits carousel */}
      <section className="reveal mx-auto max-w-[90rem] px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="mb-2 text-center">
          <p className="eyebrow">Most loved</p>
        </div>
        <TabbedCarousel
          tabs={[
            { label: "Bestsellers", content: <ProductRow products={bestsellers} /> },
            { label: "New in", content: <ProductRow products={newIn} /> },
            { label: "Under ₹2,000", content: <ProductRow products={budget} /> },
          ].filter((t) => t.content.props.products.length)}
        />
      </section>

      {/* Editorial split: one product's specs */}
      {spec && (
      <section className="reveal mt-20 bg-cream sm:mt-28">
        <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
          <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[720px]">
            <div className="absolute inset-0"><ProductArt product={spec} sizes="(min-width: 1024px) 50vw, 100vw" /></div>
          </div>
          <div className="flex flex-col justify-center px-5 py-14 sm:px-12 sm:py-16 lg:px-20">
            <p className="eyebrow">Specs up front</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.05] sm:text-6xl">{spec.name}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">{spec.description}</p>
            <ol className="mt-10 max-w-md divide-y divide-line border-y border-line">
              {spec.details.slice(0, 4).map((d, i) => (
                <li key={d} className="flex items-baseline gap-4 py-4 sm:gap-6">
                  <span className="font-serif text-xl text-gold-dark">{`0${i + 1}`}</span>
                  <span className="font-serif text-2xl">{d}</span>
                </li>
              ))}
            </ol>
            <Link href={`/products/${spec.slug}`} className="link-u link-u-on mt-10 self-start text-[0.7rem] uppercase tracking-[0.2em]">
              View product
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* Scrap mobiles: picture and copy side by side */}
      <section className="reveal mx-auto max-w-[90rem] px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="grid overflow-hidden bg-blush/50 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative flex aspect-[4/3] items-center justify-center bg-blush/60">
            <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="Illustration of an old phone with a cracked screen">
              <ellipse cx="200" cy="272" rx="90" ry="8" fill="#2a2320" opacity="0.1" />
              <g transform="rotate(-8 200 150)">
                <rect x="140" y="32" width="120" height="232" rx="20" fill="#3a302b" />
                <rect x="149" y="44" width="102" height="208" rx="12" fill="#5d4f45" />
                <rect x="184" y="51" width="32" height="5" rx="2.5" fill="#2a2320" />
                <path d="M251 84l-34 22 8 20-30 12 6 26-28 10m22-36l-24-14-22 8m66-26l-6-30m6 30l26 22m-50 34l22 24 26-4" fill="none" stroke="#fbf8f3" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" opacity="0.85" />
              </g>
            </svg>
          </div>
          <div className="flex flex-col justify-center px-5 py-10 sm:px-12 sm:py-12 lg:px-14">
            <p className="eyebrow">Sell to us</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.05] sm:text-6xl">
              Sell your <em className="text-gold-dark">scrap mobile</em>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              Dead, cracked or just old. Send us a few photos on WhatsApp and we&apos;ll reply with an offer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 sm:mt-9">
              <WhatsAppLink message={scrapMessage} className="btn btn-dark max-sm:w-full">Sell on WhatsApp</WhatsAppLink>
              <Link href="/sell-scrap-mobile" className="link-u link-u-on text-[0.7rem] uppercase tracking-[0.2em]">How it works</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product gallery */}
      <section className="reveal mx-auto max-w-[90rem] px-5 pt-20 sm:px-8 sm:pt-28">
        <SectionHead eyebrow="The range" title="More to explore" link={{ href: "/shop", label: "Shop all" }} />
        <ul className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-6">
          {gallery.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="group relative block aspect-square overflow-hidden bg-cream">
                <div className="relative h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-lux)] group-hover:scale-110">
                  <ProductArt product={p} variant={i % 2} sizes="(min-width: 1024px) 16vw, 33vw" />
                </div>
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 text-[0.65rem] uppercase tracking-[0.2em] text-ivory opacity-0 transition-all duration-500 group-hover:bg-ink/30 group-hover:opacity-100">
                  Shop
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

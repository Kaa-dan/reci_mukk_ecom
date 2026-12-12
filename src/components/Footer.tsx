import Link from "next/link";
import { categories } from "@/lib/products";
import { site } from "@/lib/site";

export function Footer() {
  const col = "text-sm font-semibold";
  const link = "inline-block py-1.5 text-paper/70 transition-colors hover:text-paper";
  return (
    <footer className="mt-20 bg-ink text-paper sm:mt-28">
      <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 sm:grid-cols-3 sm:px-8 sm:py-16 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <p className="font-display text-3xl sm:text-4xl">{site.name}<span className="text-signal">.</span></p>
          <p className="mt-4 max-w-sm leading-relaxed text-paper/70">{site.description}</p>
        </div>
        <div>
          <p className={col}>Shop</p>
          <ul className="mt-3 text-sm">
            <li><Link href="/shop" className={link}>Shop all</Link></li>
            {categories.map((c) => (
              <li key={c.slug}><Link href={`/collections/${c.slug}`} className={link}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className={col}>Picks</p>
          <ul className="mt-3 text-sm">
            <li><Link href="/shop?edit=bestsellers" className={link}>Bestsellers</Link></li>
            <li><Link href="/shop?edit=new" className={link}>New arrivals</Link></li>
            <li><Link href="/shop?edit=budget" className={link}>Under ₹2,000</Link></li>
          </ul>
        </div>
        <div>
          <p className={col}>Help</p>
          <ul className="mt-3 text-sm">
            <li><Link href="/help" className={link}>Help &amp; FAQ</Link></li>
            <li><Link href="/about" className={link}>About</Link></li>
            {site.email && <li><a href={`mailto:${site.email}`} className={link}>Contact us</a></li>}
            {site.instagram && <li><a href={site.instagram} className={link} rel="noopener">Instagram</a></li>}
          </ul>
        </div>
      </div>
      <p className="pb-safe mx-auto max-w-[90rem] border-t border-paper/10 px-5 pt-6 text-xs text-paper/55 sm:px-8">© {site.name}. All rights reserved.</p>
    </footer>
  );
}

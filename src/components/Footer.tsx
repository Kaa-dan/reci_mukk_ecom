import Link from "next/link";
import { getCategoryLinks } from "@/lib/server/categories";
import { site } from "@/lib/site";
import { helloMessage } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import { Monogram } from "./Monogram";
import { WhatsAppLink } from "./WhatsAppLink";

export async function Footer() {
  const categories = await getCategoryLinks();
  const col = "text-[0.7rem] uppercase tracking-[0.2em] text-gold";
  const link = "inline-block py-1.5 text-ivory/75 transition-colors hover:text-ivory";
  return (
    <footer className="mt-20 sm:mt-28">
      {/* Repairs band */}
      <div className="bg-blush/60">
        <div className="mx-auto grid max-w-[90rem] items-center gap-6 px-5 py-12 sm:gap-8 sm:px-8 sm:py-14 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="eyebrow">Mobile service</p>
            <h2 className="mt-3 font-serif text-[2.1rem] font-normal leading-tight sm:text-5xl">Phone not working right?</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">Screens, batteries, charging ports and more. Tell us the problem on WhatsApp and we&apos;ll confirm the price before any work starts.</p>
          </div>
          <div className="w-full lg:w-auto lg:justify-self-end">
            <Link href="/mobile-service" className="btn btn-dark max-sm:w-full">Book a repair</Link>
          </div>
        </div>
      </div>

      <div className="bg-ink text-ivory">
        <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 sm:grid-cols-4 sm:px-8 sm:py-16 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <Monogram className="mb-5 h-16 w-16 text-2xl sm:h-20 sm:w-20 sm:text-3xl" />
            <p className="font-serif text-2xl uppercase tracking-[0.3em] sm:text-3xl">
              RECY<span className="text-gold">MUKK</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/65">{site.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-ivory/75 sm:mt-8">
              <li className="flex items-center gap-3"><Icon name="list" className="h-4 w-4 text-gold" /> Specs on every product</li>
              <li className="flex items-center gap-3"><Icon name="return" className="h-4 w-4 text-gold" /> Easy 7-day returns</li>
              <li className="flex items-center gap-3"><Icon name="lock" className="h-4 w-4 text-gold" /> Order now, pay by Google Pay</li>
            </ul>
          </div>
          <div>
            <p className={col}>Shop</p>
            <ul className="mt-3 text-sm sm:mt-4">
              <li><Link href="/shop" className={link}>Shop all</Link></li>
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/collections/${c.slug}`} className={link}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={col}>Services</p>
            <ul className="mt-3 text-sm sm:mt-4">
              <li><Link href="/mobile-service" className={link}>Mobile service</Link></li>
              <li><Link href="/sell-scrap-mobile" className={link}>Sell scrap mobile</Link></li>
            </ul>
          </div>
          <div>
            <p className={col}>Picks</p>
            <ul className="mt-3 text-sm sm:mt-4">
              <li><Link href="/shop?edit=bestsellers" className={link}>Bestsellers</Link></li>
              <li><Link href="/shop?edit=new" className={link}>New arrivals</Link></li>
              <li><Link href="/shop?edit=budget" className={link}>Under ₹2,000</Link></li>
            </ul>
          </div>
          <div>
            <p className={col}>Help</p>
            <ul className="mt-3 text-sm sm:mt-4">
              <li><Link href="/help" className={link}>Help &amp; FAQ</Link></li>
              <li><Link href="/about" className={link}>About</Link></li>
              <li><WhatsAppLink message={helloMessage} className={link}>Chat on WhatsApp</WhatsAppLink></li>
              {site.email && <li><a href={`mailto:${site.email}`} className={link}>Contact us</a></li>}
              {site.instagram && <li><a href={site.instagram} className={link} rel="noopener">Instagram</a></li>}
            </ul>
          </div>
        </div>
        <div className="border-t border-ivory/10">
          <div className="pb-safe mx-auto flex max-w-[90rem] flex-col gap-3 px-5 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pb-6">
            <p>© {site.name}. All rights reserved.</p>
            <p className="tracking-[0.12em]">Pay by Google Pay</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

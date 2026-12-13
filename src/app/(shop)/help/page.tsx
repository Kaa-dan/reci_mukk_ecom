import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Promises } from "@/components/Promises";
import { formatPrice, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Help & FAQ",
  description: "Shipping, payment, returns, repairs and scrap mobile questions, answered.",
};

// Check these answers against how you actually run the shop.
const faqs = [
  ["How much is shipping?", `Free on orders over ${formatPrice(site.freeShippingThreshold)}. Below that it's ${formatPrice(site.shippingFee)}.`],
  ["Can I pay cash on delivery?", site.codFee ? `Yes. Cash on delivery adds ${formatPrice(site.codFee)} to the order. The payment options open to you are shown at checkout.` : "Yes. The payment options open to you are shown at checkout."],
  ["Can I return something?", "Yes, within 7 days of delivery, as long as it's unused and in its original box with all accessories."],
  ["How do I know it works with my phone or laptop?", "Look under Specs on the product page. Connection type, ports and supported systems are listed there."],
  ["Is it safe to use any charger?", "Use one that meets the wattage listed under Specs. A USB-C charger with a higher rating is fine: the device only draws what it needs."],
  ["How do I book a mobile repair?", "Open Mobile service, enter your phone model and the problem, and send the WhatsApp message. We'll confirm the price with you before any work starts."],
  ["Can I sell a phone that doesn't work?", "Yes. Open Sell scrap mobile and send us the model, its condition and a few photos on WhatsApp. Erase your data and sign out of your accounts first if the phone still turns on."],
];

const tips = [
  ["Charge between 20 and 80 percent", "Keeping batteries away from empty and full helps them last."],
  ["Keep it cool", "Don't charge on a bed or leave gadgets in a hot car."],
  ["Store it half charged", "If you won't use something for a month, put it away at around 50 percent."],
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-10 pt-10 sm:px-6 sm:pt-14">
      <header className="text-center">
        <p className="eyebrow">Good to know</p>
        <h1 className="mt-3 font-serif text-[2.75rem] leading-none sm:text-6xl">Help &amp; FAQ</h1>
        <p className="mx-auto mt-5 max-w-2xl text-muted">
          Shipping, payment, returns, repairs and scrap mobiles, plus a few habits that make batteries last.
        </p>
      </header>

      <ol className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-3 sm:gap-6">
        {tips.map(([t, d], i) => (
          <li key={t} className="flex gap-4 border border-line p-5 sm:gap-5 sm:p-6">
            <span className="font-serif text-4xl text-gold-dark">{i + 1}</span>
            <div>
              <h2 className="font-serif text-2xl">{t}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-16">
        <Promises />
      </section>

      <section className="mt-16 sm:mt-20">
        <h2 className="text-center font-serif text-[2.1rem] leading-tight sm:text-4xl">Frequently asked questions</h2>
        <div className="mt-8 border-t border-line sm:mt-10">
          {faqs.map(([q, a]) => (
            <details key={q} className="border-b border-line py-5">
              <summary className="flex items-center justify-between gap-4 font-serif text-lg sm:text-xl">
                {q}
                <Icon name="chevron" className="chevron h-5 w-5 shrink-0 transition-transform" />
              </summary>
              <p className="pt-3 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

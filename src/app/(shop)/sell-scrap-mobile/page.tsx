import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { scrapMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sell your scrap mobile",
  description: "Sell a dead, broken or old mobile. Send photos on WhatsApp to get an offer.",
};

// Check these answers against what you actually accept.
const accepted = [
  ["Dead phones", "Won't turn on or won't charge."],
  ["Broken screens", "Cracked glass, lines or a black display."],
  ["Water damage", "Even if it stopped working long ago."],
  ["Old models", "Working phones you no longer use, keypad phones included."],
];

const steps = [
  ["Message us", "Tap the button and fill in the model and condition."],
  ["Send photos", "Front, back and any damage, in the same chat."],
  ["Get an offer", "We reply with a price. If you're happy with it, we arrange the handover."],
];

const before = [
  "Back up your photos and contacts",
  "Sign out of your Google or Apple account and turn off Find My",
  "Erase the phone from its settings",
  "Take out the SIM and memory card",
  "Keep the bill or box ready, and a photo ID, to show it's yours",
];

export default function SellScrapMobilePage() {
  const button = (
    <WhatsAppLink message={scrapMessage} className="btn btn-dark max-sm:w-full">
      <Icon name="chat" className="h-5 w-5" />
      Sell on WhatsApp
    </WhatsAppLink>
  );
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-6 sm:px-8 sm:pt-8">
      <header className="rounded-3xl bg-wash px-6 py-12 sm:px-12 sm:py-20">
        <h1 className="max-w-3xl font-display text-[2.75rem] leading-none sm:text-7xl">Sell your scrap mobile</h1>
        <p className="mb-8 mt-5 max-w-lg text-lg leading-relaxed text-ink/75">Dead, cracked or just old. Send us a few photos on WhatsApp and we&apos;ll reply with an offer.</p>
        {button}
      </header>

      <section className="pt-14 sm:pt-20">
        <h2 className="font-display text-3xl sm:text-4xl">What we buy</h2>
        <ul className="mt-6 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {accepted.map(([t, d]) => (
            <li key={t}>
              <h3 className="font-display text-lg">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-14 pt-14 sm:pt-20 lg:grid-cols-2 lg:gap-20">
        <section>
          <h2 className="font-display text-3xl sm:text-4xl">How it works</h2>
          <ol className="mt-6 divide-y divide-line border-y border-line">
            {steps.map(([t, d], n) => (
              <li key={t} className="flex gap-5 py-5">
                <span className="font-display text-lg text-signal-dark">{n + 1}</span>
                <div>
                  <h3 className="font-display text-lg">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-3xl bg-mist p-6 sm:p-8">
          <h2 className="font-display text-3xl">Before you hand it over</h2>
          <ul className="mt-6 space-y-4">
            {before.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-signal-dark" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">Phone won&apos;t turn on? You can still sign it out and erase it from your Google or Apple account on another device. Tell us in the chat.</p>
        </section>
      </div>

      <div className="pt-12">{button}</div>
    </div>
  );
}

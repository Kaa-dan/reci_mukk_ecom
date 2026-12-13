import type { Metadata } from "next";
import { ServiceForm } from "@/components/ServiceForm";
import { services } from "@/lib/services";
import { formatPrice } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mobile service",
  description: "Screen, battery, charging port, camera and software repairs. Book on WhatsApp.",
};

export default function MobileServicePage() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-10 sm:px-8 sm:pt-16">
      <header className="fade-up max-w-2xl">
        <h1 className="font-display text-[2.75rem] leading-none sm:text-7xl">Mobile service</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">Tell us your phone and what&apos;s wrong. We&apos;ll confirm the price on WhatsApp before any work starts.</p>
      </header>

      <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <section className="max-lg:order-2">
          <h2 className="font-display text-3xl sm:text-4xl">What we repair</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {services.map((s) => (
              <li key={s.name} className="flex items-start justify-between gap-6 py-5">
                <div>
                  <h3 className="font-display text-lg">{s.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
                <p className="shrink-0 pt-0.5 text-sm">from <span className="text-base font-medium">{formatPrice(s.from)}</span></p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted">Starting prices. The final price depends on your model and the parts it needs.</p>
        </section>

        <section className="rounded-3xl bg-mist p-5 sm:p-8 lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-6 font-display text-3xl">Book a repair</h2>
          <ServiceForm />
        </section>
      </div>
    </div>
  );
}

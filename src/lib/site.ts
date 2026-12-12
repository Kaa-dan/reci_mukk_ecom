// Brand-wide settings. Change these in one place.
export const site = {
  name: "Recimukk",
  tagline: "Everyday gadgets, plainly explained",
  description:
    "Audio, wearables, charging, smart home and desk gear, with the specs that matter up front.",
  currency: "INR",
  locale: "en-IN",
  freeShippingThreshold: 999,
  shippingFee: 79,
  codEnabled: true,
  codFee: 49, // extra charge for cash on delivery; set 0 to waive
  // Leave blank to hide the link until you have an address to show.
  instagram: "",
  email: "",
};

const formatter = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return formatter.format(amount);
}

// What shoppers can count on. Shown on the home page and the help page.
export const promises = [
  { title: "Specs up front", text: "Battery, ports and compatibility are listed on every product, before the marketing.", icon: "list" },
  { title: "Free shipping", text: `Free on orders over ${formatPrice(site.freeShippingThreshold)}. Below that it's ${formatPrice(site.shippingFee)}.`, icon: "truck" },
  { title: "Cash on delivery", text: "Pay when it reaches your door.", icon: "wallet" },
  { title: "7-day returns", text: "Not right for you? Send it back unused in its original box within 7 days.", icon: "return" },
] as const;

const costFormatter = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
  maximumFractionDigits: 2,
});

/** Like formatPrice, but keeps paise: purchase costs are often fractional. */
export function formatCost(amount: number) {
  return costFormatter.format(amount);
}

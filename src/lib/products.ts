// Product types, categories and the seed catalogue.
// Live product data comes from MongoDB (see src/lib/server/catalog.ts);
// `seedProducts` is only used by `npm run db:seed`.

export type CategorySlug = "audio" | "wearables" | "charging" | "smart-home" | "desk";

export const connections = [
  { key: "bluetooth", label: "Bluetooth" },
  { key: "wifi", label: "Wi-Fi" },
  { key: "usb-c", label: "USB-C" },
  { key: "none", label: "Other" },
] as const;
export type Connectivity = (typeof connections)[number]["key"];

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
};

/** Stock held for one value of a product's option, e.g. colour Graphite. */
export type Variant = { value: string; stock: number };

/** What the storefront sees. Never add cost or supplier data here: it is sent to browsers. */
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  compareAtPrice?: number;
  short: string;
  description: string;
  details: string[];
  option?: { name: string; values: string[] };
  /** Per-value stock when the product has an option; `stock` is then their sum. */
  variants?: Variant[];
  /** How it connects; used for storefront filters. */
  connectivity?: Connectivity;
  bestseller?: boolean;
  isNew?: boolean;
  /** Main photo (the first of `images`). */
  image?: string;
  /** All uploaded photos, main first. */
  images?: string[];
  /** Background tint for the placeholder artwork */
  tint: string;
  stock: number;
  active: boolean;
};

/** Admin-only fields, kept off the storefront. */
export type ProductPrivate = {
  sku?: string;
  /** Weighted average cost per unit (what you paid). */
  costPrice?: number;
  supplier?: string;
  weightGrams?: number;
  /** Flag as low stock at or below this count. */
  lowStockAt: number;
};

export type AdminProduct = Product & ProductPrivate;

export const DEFAULT_LOW_STOCK = 5;

/** Stock still available for one option value (falls back to the product total). */
export function stockFor(p: Pick<Product, "stock" | "variants">, value?: string) {
  if (value && p.variants?.length) return p.variants.find((v) => v.value === value)?.stock ?? 0;
  return p.stock;
}

/** The fields needed to draw a product thumbnail (also stored in the cart). */
export type ProductArtInfo = Pick<Product, "slug" | "name" | "category" | "connectivity" | "tint" | "image" | "images">;

export type SeedProduct = Omit<Product, "id" | "stock" | "active" | "variants" | "images">;

export const categories: Category[] = [
  { slug: "audio", name: "Audio", blurb: "Earbuds, headphones and speakers" },
  { slug: "wearables", name: "Wearables", blurb: "Watches and bands for everyday tracking" },
  { slug: "charging", name: "Charging", blurb: "Chargers, power banks and docks" },
  { slug: "smart-home", name: "Smart home", blurb: "Plugs and lights you control from your phone" },
  { slug: "desk", name: "Desk", blurb: "Keyboards and hubs for a tidier setup" },
];

// SAMPLE catalogue: placeholder products, specs and prices. Replace them with
// your real stock in the admin before taking orders.
const colours = { name: "Colour", values: ["Graphite", "Cloud"] };

export const seedProducts: SeedProduct[] = [
  {
    slug: "pulse-wireless-earbuds",
    name: "Pulse Wireless Earbuds",
    category: "audio",
    price: 2499,
    compareAtPrice: 3499,
    short: "Pocket-size buds with noise cancelling.",
    description: "Small, light earbuds for calls and commutes. Tap to switch between noise cancelling and hearing what's around you.",
    details: ["Bluetooth 5.3", "Active noise cancelling", "6 hours per charge, 24 with the case", "USB-C charging case", "Three ear tip sizes in the box"],
    option: colours,
    connectivity: "bluetooth",
    bestseller: true,
    tint: "#DDE5EA",
  },
  {
    slug: "drift-over-ear-headphones",
    name: "Drift Over-Ear Headphones",
    category: "audio",
    price: 4999,
    compareAtPrice: 6499,
    short: "Soft cushions, long battery, quiet flights.",
    description: "Over-ear headphones made for long sessions. The cushions are deep, the headband folds flat, and a wired mode takes over when the battery runs out.",
    details: ["Bluetooth 5.3 and 3.5 mm wired", "Active noise cancelling", "Up to 40 hours of playback", "40 mm drivers", "Folds flat"],
    option: colours,
    connectivity: "bluetooth",
    bestseller: true,
    tint: "#FFDCCB",
  },
  {
    slug: "boulder-mini-speaker",
    name: "Boulder Mini Speaker",
    category: "audio",
    price: 1799,
    short: "Big enough for a room, small enough for a bag.",
    description: "A compact speaker with a carry loop. Pair two for stereo, or take one to the terrace.",
    details: ["Bluetooth 5.3", "10 W output", "Up to 12 hours of playback", "IPX5 splash resistant", "USB-C charging"],
    connectivity: "bluetooth",
    isNew: true,
    tint: "#E3E6D6",
  },
  {
    slug: "orbit-smartwatch",
    name: "Orbit Smartwatch",
    category: "wearables",
    price: 3999,
    compareAtPrice: 4999,
    short: "Notifications, workouts and sleep on your wrist.",
    description: "A bright always-on display with your messages, steps and sleep at a glance. Swap the strap without tools.",
    details: ["1.43 inch AMOLED display", "Heart rate and sleep tracking", "Up to 7 days of battery", "Works with Android and iPhone", "22 mm quick-release strap"],
    option: colours,
    connectivity: "bluetooth",
    bestseller: true,
    tint: "#D8DEE3",
  },
  {
    slug: "loop-fitness-band",
    name: "Loop Fitness Band",
    category: "wearables",
    price: 1499,
    short: "Light tracking, two weeks between charges.",
    description: "A slim band that counts steps, tracks sleep and buzzes for calls, without feeling like a watch.",
    details: ["1.1 inch colour display", "Step, heart rate and sleep tracking", "Up to 14 days of battery", "5 ATM water resistance"],
    connectivity: "bluetooth",
    isNew: true,
    tint: "#FFE3D4",
  },
  {
    slug: "brick-65w-gan-charger",
    name: "Brick 65W GaN Charger",
    category: "charging",
    price: 1999,
    compareAtPrice: 2799,
    short: "One plug for your laptop, phone and buds.",
    description: "A small wall charger with three ports and enough power for most USB-C laptops.",
    details: ["65 W total output", "2 USB-C ports, 1 USB-A port", "USB Power Delivery 3.0", "Indian plug"],
    connectivity: "usb-c",
    bestseller: true,
    tint: "#E8E4DA",
  },
  {
    slug: "reserve-20000-power-bank",
    name: "Reserve 20,000 Power Bank",
    category: "charging",
    price: 2299,
    short: "Several phone charges in one slab.",
    description: "A high-capacity power bank with a percentage display, so you always know what's left.",
    details: ["20,000 mAh", "22.5 W fast charging", "1 USB-C in/out, 2 USB-A out", "Battery percentage display"],
    connectivity: "usb-c",
    tint: "#DCE4DF",
  },
  {
    slug: "trio-charging-stand",
    name: "Trio Charging Stand",
    category: "charging",
    price: 2999,
    short: "Phone, watch and buds on one stand.",
    description: "One cable in, three devices charged. The magnetic pad holds your phone upright while you work.",
    details: ["15 W magnetic phone pad", "Watch and earbud pads", "USB-C input", "Cable in the box"],
    connectivity: "usb-c",
    isNew: true,
    tint: "#E2E0EA",
  },
  {
    slug: "switch-smart-plug",
    name: "Switch Smart Plug",
    category: "smart-home",
    price: 899,
    short: "Turn anything on or off from your phone.",
    description: "Schedule a lamp, cut standby power, or check whether you left the iron on.",
    details: ["16 A rated", "2.4 GHz Wi-Fi", "Timers and schedules", "Energy use monitoring"],
    connectivity: "wifi",
    bestseller: true,
    tint: "#DFE7EC",
  },
  {
    slug: "beam-desk-lamp",
    name: "Beam Smart Desk Lamp",
    category: "smart-home",
    price: 2199,
    short: "Warm for evenings, cool for deadlines.",
    description: "An adjustable lamp with touch controls and app schedules. Moves from warm to cool light as the day goes on.",
    details: ["2700 K to 6500 K", "Touch dimming", "2.4 GHz Wi-Fi", "Adjustable arm"],
    connectivity: "wifi",
    tint: "#F6E7C9",
  },
  {
    slug: "tactile-75-keyboard",
    name: "Tactile 75 Keyboard",
    category: "desk",
    price: 3499,
    compareAtPrice: 4299,
    short: "A compact mechanical board with a volume knob.",
    description: "Seventy-five percent layout, hot-swappable switches and a knob that does what you tell it to.",
    details: ["75% layout", "Hot-swappable tactile switches", "Bluetooth, 2.4 GHz and USB-C", "Mac and Windows keycaps"],
    connectivity: "bluetooth",
    isNew: true,
    tint: "#DADFE2",
  },
  {
    slug: "seven-port-usb-c-hub",
    name: "Seven-Port USB-C Hub",
    category: "desk",
    price: 1699,
    short: "The ports your laptop left out.",
    description: "HDMI, USB-A, card readers and pass-through charging from a single USB-C cable.",
    details: ["4K HDMI at 60 Hz", "2 USB-A 3.0, 1 USB-C data", "SD and microSD readers", "100 W pass-through charging"],
    connectivity: "usb-c",
    tint: "#E6E8E3",
  },
];

export const categorySlugs = categories.map((c) => c.slug);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function toArtInfo(p: ProductArtInfo): ProductArtInfo {
  return { slug: p.slug, name: p.name, category: p.category, connectivity: p.connectivity, tint: p.tint, image: p.image };
}

// Product types, categories and the seed catalogue.
// Live product data comes from MongoDB (see src/lib/server/catalog.ts);
// `seedProducts` is only used by `npm run db:seed`.

/** Categories are managed in the admin, so any slug is possible. */
export type CategorySlug = string;

export const connections = [
  { key: "bluetooth", label: "Bluetooth" },
  { key: "wifi", label: "Wi-Fi" },
  { key: "usb-c", label: "USB-C" },
  { key: "none", label: "Other" },
] as const;
export type Connectivity = (typeof connections)[number]["key"];

/** What menus and filters need. */
export type CategoryLink = { slug: CategorySlug; name: string };

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
  /** Photo for the home page tile; without one, a product from the category is shown. */
  image?: string;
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

// Starting categories. Once the admin has saved its own, those are used instead
// (see src/lib/server/categories.ts).
export const defaultCategories: Category[] = [
  { slug: "earbuds", name: "Earbuds", blurb: "AirPod-style wireless pairs with a charging case" },
  { slug: "headsets", name: "Headsets", blurb: "Over-ear headphones for music, calls and gaming" },
  { slug: "mics", name: "Mics", blurb: "Clip-on, desk and karaoke microphones" },
  { slug: "speakers", name: "Speakers", blurb: "Portable speakers, party speakers and soundbars" },
  { slug: "chargers", name: "Chargers", blurb: "Wall chargers, car chargers and power banks" },
  { slug: "watches", name: "Watches", blurb: "Smartwatches and fitness bands" },
];

// SAMPLE catalogue: placeholder products, specs and prices. Replace them with
// your real stock in the admin before taking orders.
const colours = { name: "Colour", values: ["Graphite", "Cloud"] };

export const seedProducts: SeedProduct[] = [
  {
    slug: "pulse-wireless-earbuds",
    name: "Pulse Wireless Earbuds",
    category: "earbuds",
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
    category: "headsets",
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
    category: "speakers",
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
    category: "watches",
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
    category: "watches",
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
    category: "chargers",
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
    category: "chargers",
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
    category: "chargers",
    price: 2999,
    short: "Phone, watch and buds on one stand.",
    description: "One cable in, three devices charged. The magnetic pad holds your phone upright while you work.",
    details: ["15 W magnetic phone pad", "Watch and earbud pads", "USB-C input", "Cable in the box"],
    connectivity: "usb-c",
    isNew: true,
    tint: "#E2E0EA",
  },
  {
    slug: "pebble-air-earbuds",
    name: "Pebble Air Earbuds",
    category: "earbuds",
    price: 1499,
    compareAtPrice: 1999,
    short: "Open-fit buds with a stem, light enough to forget.",
    description: "AirPod-style earbuds that rest in your ear without silicone tips. Tap the stem to answer calls or skip a track.",
    details: ["Bluetooth 5.3", "Open fit, no ear tips", "5 hours per charge, 20 with the case", "USB-C charging case", "Touch controls"],
    option: colours,
    connectivity: "bluetooth",
    bestseller: true,
    tint: "#E3E6D6",
  },
  {
    slug: "pebble-pro-earbuds",
    name: "Pebble Pro Earbuds",
    category: "earbuds",
    price: 2999,
    compareAtPrice: 3999,
    short: "Noise cancelling and a case that charges wirelessly.",
    description: "A sealed fit with noise cancelling for travel, and a mode that lets voices through when you need them.",
    details: ["Bluetooth 5.3", "Active noise cancelling", "7 hours per charge, 28 with the case", "USB-C and wireless charging case", "IPX4 sweat resistant"],
    connectivity: "bluetooth",
    isNew: true,
    tint: "#FFE3D4",
  },
  {
    slug: "relay-call-headset",
    name: "Relay Call Headset",
    category: "headsets",
    price: 2799,
    short: "A boom mic for calls, soft cushions for the day.",
    description: "An over-ear headset with a microphone that sits near your mouth and folds away when the call ends.",
    details: ["Bluetooth 5.2 and USB-C wired", "Fold-away boom mic", "Up to 30 hours of talk time", "Mute button on the ear cup"],
    connectivity: "bluetooth",
    isNew: true,
    tint: "#DCE4DF",
  },
  {
    slug: "arena-gaming-headset",
    name: "Arena Gaming Headset",
    category: "headsets",
    price: 2299,
    compareAtPrice: 2999,
    short: "Wired, wide and comfortable through long matches.",
    description: "Large over-ear cups, 50 mm drivers and a detachable mic. Plug it in and play.",
    details: ["USB-C wired, USB-A adapter in the box", "50 mm drivers", "Detachable microphone", "Volume wheel on the cable"],
    connectivity: "usb-c",
    tint: "#E2E0EA",
  },
  {
    slug: "clip-wireless-mic",
    name: "Clip Wireless Mic",
    category: "mics",
    price: 1999,
    compareAtPrice: 2799,
    short: "Clip it on, plug in the receiver, start recording.",
    description: "Two small clip-on mics and one receiver for your phone. Made for interviews, reels and classes.",
    details: ["2 transmitters, 1 USB-C receiver", "Up to 20 m range in open space", "Up to 6 hours per charge", "Wind covers in the box"],
    connectivity: "usb-c",
    bestseller: true,
    tint: "#FFDCCB",
  },
  {
    slug: "studio-desk-mic",
    name: "Studio Desk Mic",
    category: "mics",
    price: 3299,
    short: "Clear voice for calls, streams and podcasts.",
    description: "A USB microphone on a weighted stand, with a mute button and a headphone socket so you can hear yourself.",
    details: ["USB-C connection", "Cardioid pickup", "Mute button and gain dial", "3.5 mm headphone monitoring"],
    connectivity: "usb-c",
    isNew: true,
    tint: "#DADFE2",
  },
  {
    slug: "encore-karaoke-mic",
    name: "Encore Karaoke Mic",
    category: "mics",
    price: 1299,
    compareAtPrice: 1699,
    short: "A microphone with its own speaker built in.",
    description: "Pair it with your phone, pick a song and sing. The speaker is in the handle, so there's nothing else to set up.",
    details: ["Bluetooth 5.0", "5 W built-in speaker", "Up to 5 hours per charge", "Echo and volume controls"],
    connectivity: "bluetooth",
    tint: "#F6E7C9",
  },
  {
    slug: "rally-party-speaker",
    name: "Rally Party Speaker",
    category: "speakers",
    price: 6499,
    compareAtPrice: 7999,
    short: "Loud enough for the terrace, with a mic input.",
    description: "A large portable speaker with a carry handle, lights you can switch off and a socket for a wired mic.",
    details: ["Bluetooth 5.3", "60 W output", "Up to 10 hours of playback", "6.3 mm mic input", "USB-C charging"],
    connectivity: "bluetooth",
    bestseller: true,
    tint: "#D8DEE3",
  },
  {
    slug: "stretch-soundbar",
    name: "Stretch Soundbar",
    category: "speakers",
    price: 4499,
    short: "Clearer dialogue from a slim bar under the TV.",
    description: "A compact soundbar that connects with one HDMI cable, or over Bluetooth when you want music.",
    details: ["80 W output", "HDMI ARC, optical and Bluetooth", "Wall mount in the box", "Remote control"],
    connectivity: "bluetooth",
    tint: "#E8E4DA",
  },
  {
    slug: "cube-20w-charger",
    name: "Cube 20W USB-C Charger",
    category: "chargers",
    price: 799,
    compareAtPrice: 1199,
    short: "A small fast charger for your phone.",
    description: "One USB-C port and enough power to fast charge most phones. Small enough to leave in your bag.",
    details: ["20 W output", "1 USB-C port", "USB Power Delivery 3.0", "Indian plug", "Cable sold separately"],
    connectivity: "usb-c",
    bestseller: true,
    tint: "#DFE7EC",
  },
  {
    slug: "lane-car-charger",
    name: "Lane Car Charger",
    category: "chargers",
    price: 699,
    short: "Two ports for the drive.",
    description: "Sits nearly flush in the car socket and charges two devices at once.",
    details: ["38 W total output", "1 USB-C port, 1 USB-A port", "Works with 12 V and 24 V sockets"],
    connectivity: "usb-c",
    tint: "#E6E8E3",
  },
  {
    slug: "ridge-rugged-watch",
    name: "Ridge Rugged Watch",
    category: "watches",
    price: 4499,
    compareAtPrice: 5499,
    short: "A tougher smartwatch for outdoor days.",
    description: "A raised metal bezel, big buttons and a battery that lasts through a long trip.",
    details: ["1.4 inch AMOLED display", "Built-in GPS", "Up to 14 days of battery", "5 ATM water resistance", "Works with Android and iPhone"],
    connectivity: "bluetooth",
    isNew: true,
    tint: "#E3E6D6",
  },
];

export function toArtInfo(p: ProductArtInfo): ProductArtInfo {
  return { slug: p.slug, name: p.name, category: p.category, connectivity: p.connectivity, tint: p.tint, image: p.image };
}

// Moves the original sample products to the current categories and hides the ones no longer sold.
//   npm run db:migrate-catalogue              preview only
//   npm run db:migrate-catalogue -- --apply   write the changes
// Safe to run again: only products still in an old category are touched, and nothing is deleted.
import { MongoClient } from "mongodb";

const oldCategories = ["audio", "wearables", "charging", "smart-home", "desk"];
const moves: Record<string, string> = {
  "pulse-wireless-earbuds": "earbuds",
  "drift-over-ear-headphones": "headsets",
  "boulder-mini-speaker": "speakers",
  "orbit-smartwatch": "watches",
  "loop-fitness-band": "watches",
  "brick-65w-gan-charger": "chargers",
  "reserve-20000-power-bank": "chargers",
  "trio-charging-stand": "chargers",
};
const hide = ["switch-smart-plug", "beam-desk-lamp", "tactile-75-keyboard", "seven-port-usb-c-hub"];

const apply = process.argv.includes("--apply");
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set (see .env.example)");
const client = await new MongoClient(uri).connect();
try {
  const name = process.env.MONGODB_DB || "recimukk";
  const products = client.db(name).collection("products");
  console.log(`Database "${name}": ${await products.countDocuments()} products. ${apply ? "Applying" : "Preview only"}.`);

  for (const p of await products.find({ category: { $in: oldCategories } }).sort({ createdAt: 1 }).toArray()) {
    const to = Object.hasOwn(moves, p.slug) ? moves[p.slug] : undefined;
    const set = to ? { category: to } : hide.includes(p.slug) && p.active !== false ? { active: false } : null;
    if (set) {
      console.log(to ? `move  ${p.slug}: ${p.category} -> ${to}` : `hide  ${p.slug}`);
      if (apply) await products.updateOne({ _id: p._id, category: p.category }, { $set: { ...set, updatedAt: new Date() } });
    } else if (!hide.includes(p.slug)) {
      console.log(`CHECK ${p.slug}: not a sample product, still in "${p.category}". Pick a new category in the admin.`);
    }
  }
} finally {
  await client.close();
}

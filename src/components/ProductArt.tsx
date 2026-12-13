import Image from "next/image";
import type { ProductArtInfo } from "@/lib/products";
import { productImages } from "@/lib/renders";

// Gadget illustrations drawn in SVG, so the store looks finished before
// photography is ready. As soon as a product has a photo, the photo is used.

const C = { mist: "#ebe2d7", body: "#3a302b", dark: "#2a2320", edge: "#5d4f45", light: "#fffdf9", grey: "#d9c8b4", mid: "#a8957f", signal: "#b08d57" };

const drawings = {
  earbuds: (
    <g>
      {[{ x: 138, f: 1 }, { x: 262, f: -1 }].map(({ x, f }) => (
        <g key={x} transform={`translate(${x} 0) scale(${f} 1)`}>
          <rect x={-2} y={128} width={30} height={112} rx={15} fill={C.body} />
          <circle cx={2} cy={136} r={38} fill={C.body} />
          <ellipse cx={-28} cy={144} rx={17} ry={22} fill={C.grey} />
          <circle cx={10} cy={130} r={11} fill={C.edge} />
          <rect x={8} y={222} width={10} height={5} rx={2.5} fill={C.signal} />
        </g>
      ))}
      <rect x={92} y={276} width={216} height={126} rx={56} fill={C.light} />
      <path d="M92 326h216" stroke={C.grey} strokeWidth={3} />
      <rect x={180} y={320} width={40} height={12} rx={6} fill={C.grey} />
      <circle cx={200} cy={358} r={5} fill={C.signal} />
    </g>
  ),
  headphones: (
    <g>
      <path d="M96 288v-40a104 104 0 01208 0v40" fill="none" stroke={C.body} strokeWidth={26} />
      <path d="M118 176a104 104 0 01164 0" fill="none" stroke={C.edge} strokeWidth={10} strokeLinecap="round" />
      <rect x={62} y={258} width={74} height={126} rx={36} fill={C.body} />
      <rect x={264} y={258} width={74} height={126} rx={36} fill={C.body} />
      <rect x={120} y={268} width={30} height={106} rx={15} fill={C.light} />
      <rect x={250} y={268} width={30} height={106} rx={15} fill={C.light} />
      <circle cx={92} cy={321} r={13} fill={C.signal} />
      <circle cx={302} cy={321} r={13} fill={C.edge} />
    </g>
  ),
  speaker: (
    <g>
      <path d="M256 146c58-30 78 24 46 62" fill="none" stroke={C.signal} strokeWidth={13} strokeLinecap="round" />
      <rect x={92} y={142} width={216} height={252} rx={54} fill={C.body} />
      {Array.from({ length: 9 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) => <circle key={`${r}-${c}`} cx={128 + c * 18} cy={206 + r * 18} r={4} fill={C.edge} />),
      )}
      <rect x={164} y={160} width={72} height={18} rx={9} fill={C.edge} />
      <circle cx={178} cy={169} r={3.5} fill={C.light} /><circle cx={200} cy={169} r={3.5} fill={C.light} /><circle cx={222} cy={169} r={3.5} fill={C.signal} />
    </g>
  ),
  soundbar: (
    <g>
      <rect x={62} y={112} width={276} height={166} rx={12} fill={C.dark} /><rect x={72} y={122} width={256} height={146} rx={6} fill={C.edge} />
      <path d="M200 278v30" stroke={C.dark} strokeWidth={16} />
      <rect x={28} y={330} width={344} height={62} rx={26} fill={C.body} />
      {Array.from({ length: 17 }, (_, c) => [350, 361, 372].map((y) => <circle key={`${c}-${y}`} cx={64 + c * 15} cy={y} r={3} fill={C.edge} />))}
      <circle cx={340} cy={361} r={7} fill={C.signal} />
    </g>
  ),
  mic: (
    <g>
      <path d="M128 206v34a72 72 0 00144 0v-34" fill="none" stroke={C.mid} strokeWidth={12} strokeLinecap="round" />
      <path d="M200 312v84" stroke={C.mid} strokeWidth={14} />
      <rect x={124} y={388} width={152} height={26} rx={13} fill={C.body} />
      <rect x={148} y={82} width={104} height={206} rx={52} fill={C.body} />
      {[122, 144, 166].map((y) => <path key={y} d={`M170 ${y}h60`} stroke={C.edge} strokeWidth={9} strokeLinecap="round" />)}
      <path d="M148 196h104" stroke={C.signal} strokeWidth={10} />
      <circle cx={200} cy={240} r={10} fill={C.light} />
    </g>
  ),
  watch: (
    <g>
      <path d="M150 168l14-100h72l14 100M150 332l14 100h72l14-100" fill={C.signal} />
      <rect x={300} y={226} width={14} height={36} rx={6} fill={C.edge} />
      <circle cx={200} cy={250} r={106} fill={C.body} />
      <circle cx={200} cy={250} r={90} fill={C.dark} />
      <circle cx={200} cy={250} r={74} fill="none" stroke={C.edge} strokeWidth={9} />
      <path d="M200 176a74 74 0 11-70 98" fill="none" stroke={C.signal} strokeWidth={9} strokeLinecap="round" />
      <text x={200} y={264} textAnchor="middle" fontSize={42} fontWeight={650} fill={C.light}>10:24</text>
    </g>
  ),
  band: (
    <g>
      <rect x={160} y={64} width={80} height={372} rx={36} fill={C.signal} />
      {[388, 404].map((y) => <circle key={y} cx={200} cy={y} r={4} fill={C.dark} opacity={0.5} />)}
      <rect x={146} y={150} width={108} height={200} rx={46} fill={C.body} />
      <rect x={158} y={164} width={84} height={172} rx={36} fill={C.dark} />
      <text x={200} y={228} textAnchor="middle" fontSize={24} fontWeight={650} fill={C.light}>8,412</text>
      <path d="M176 264h48" stroke={C.edge} strokeWidth={8} strokeLinecap="round" />
      <path d="M176 264h34" stroke={C.signal} strokeWidth={8} strokeLinecap="round" />
    </g>
  ),
  charger: (
    <g>
      <rect x={150} y={92} width={14} height={62} rx={7} fill={C.mid} /><rect x={236} y={92} width={14} height={62} rx={7} fill={C.mid} />
      <rect x={100} y={142} width={200} height={244} rx={34} fill={C.light} />
      <path d="M100 206h200" stroke={C.grey} strokeWidth={3} />
      <path d="M204 154l-18 25h13l-5 19 20-27h-13z" fill={C.signal} />
      <rect x={160} y={236} width={80} height={24} rx={12} fill={C.body} /><rect x={160} y={280} width={80} height={24} rx={12} fill={C.body} />
      <rect x={160} y={324} width={80} height={30} rx={5} fill={C.body} /><rect x={170} y={332} width={60} height={9} fill={C.signal} />
    </g>
  ),
  carcharger: (
    <g>
      <rect x={180} y={358} width={40} height={40} rx={10} fill={C.mid} />
      <path d="M152 214h96l-14 152h-68z" fill={C.body} />
      <rect x={140} y={268} width={18} height={44} rx={8} fill={C.mid} /><rect x={242} y={268} width={18} height={44} rx={8} fill={C.mid} />
      <rect x={124} y={112} width={152} height={112} rx={30} fill={C.light} />
      <rect x={150} y={142} width={100} height={20} rx={10} fill={C.body} />
      <rect x={150} y={176} width={100} height={26} rx={5} fill={C.body} /><rect x={160} y={183} width={80} height={8} fill={C.signal} />
    </g>
  ),
  powerbank: (
    <g>
      <rect x={116} y={88} width={168} height={324} rx={32} fill={C.body} />
      <rect x={138} y={112} width={124} height={62} rx={16} fill={C.dark} />
      <text x={200} y={155} textAnchor="middle" fontSize={34} fontWeight={650} fill={C.signal}>87%</text>
      {[0, 1, 2, 3].map((n) => <rect key={n} x={150 + n * 27} y={354} width={19} height={8} rx={4} fill={n < 3 ? C.light : C.edge} />)}
      <path d="M208 222l-32 46h22l-8 38 34-50h-22z" fill={C.edge} />
    </g>
  ),
  stand: (
    <g>
      <rect x={72} y={372} width={256} height={28} rx={14} fill={C.body} />
      <rect x={146} y={250} width={22} height={130} fill={C.edge} />
      <rect x={96} y={112} width={122} height={226} rx={24} fill={C.dark} /><rect x={104} y={120} width={106} height={210} rx={18} fill={C.edge} />
      <circle cx={157} cy={225} r={34} fill="none" stroke={C.signal} strokeWidth={8} />
      <rect x={264} y={270} width={14} height={106} fill={C.edge} />
      <circle cx={271} cy={248} r={36} fill={C.body} /><circle cx={271} cy={248} r={23} fill={C.light} />
      <rect x={232} y={348} width={76} height={26} rx={13} fill={C.light} />
    </g>
  ),
  plug: (
    <g>
      <rect x={96} y={132} width={208} height={250} rx={60} fill={C.light} />
      <circle cx={200} cy={244} r={74} fill={C.mist} stroke={C.grey} strokeWidth={4} />
      <circle cx={200} cy={212} r={13} fill={C.body} /><circle cx={170} cy={262} r={10} fill={C.body} /><circle cx={230} cy={262} r={10} fill={C.body} />
      <rect x={176} y={340} width={48} height={14} rx={7} fill={C.signal} />
      <path d="M164 100a52 52 0 0172 0M180 116a29 29 0 0140 0" fill="none" stroke={C.body} strokeWidth={9} strokeLinecap="round" />
    </g>
  ),
  lamp: (
    <g>
      <path d="M78 196h150l52 216H26z" fill="#ffffff" opacity={0.5} />
      <rect x={252} y={392} width={110} height={22} rx={11} fill={C.body} />
      <path d="M308 394V206L222 142" fill="none" stroke={C.body} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={308} cy={206} r={13} fill={C.signal} />
      <rect x={70} y={152} width={170} height={38} rx={19} fill={C.body} /><rect x={86} y={184} width={138} height={9} rx={4} fill="#ffc65c" />
    </g>
  ),
  keyboard: (
    <g>
      <rect x={36} y={166} width={328} height={178} rx={24} fill={C.body} />
      {[0, 1, 2, 3].map((r) =>
        Array.from({ length: 10 }, (_, c) => (
          (r === 0 && c === 9) || (r === 3 && c > 2 && c < 7) ? null :
          <rect key={`${r}-${c}`} x={53 + c * 29.8} y={184 + r * 36} width={26} height={30} rx={6} fill={r === 0 && c === 0 ? C.signal : c === 9 || r === 3 ? C.mid : C.light} />
        )),
      )}
      <rect x={142.4} y={292} width={115.4} height={30} rx={6} fill={C.light} />
      <circle cx={334} cy={199} r={15} fill={C.signal} /><path d="M334 188v8" stroke={C.light} strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  hub: (
    <g>
      <path d="M200 176C200 96 270 130 270 60" fill="none" stroke={C.body} strokeWidth={13} />
      <rect x={252} y={40} width={36} height={44} rx={8} fill={C.edge} /><rect x={260} y={24} width={20} height={18} rx={5} fill={C.mid} />
      <rect x={136} y={160} width={128} height={274} rx={26} fill={C.mid} /><rect x={146} y={170} width={108} height={254} rx={18} fill={C.grey} />
      <rect x={170} y={194} width={60} height={22} rx={4} fill={C.dark} />
      {[236, 270].map((y) => <g key={y}><rect x={172} y={y} width={56} height={20} rx={3} fill={C.dark} /><rect x={179} y={y + 5} width={42} height={5} fill={C.signal} /></g>)}
      <rect x={178} y={306} width={44} height={15} rx={7.5} fill={C.dark} /><rect x={178} y={336} width={44} height={15} rx={7.5} fill={C.dark} />
      <rect x={166} y={370} width={68} height={8} rx={3} fill={C.dark} /><rect x={178} y={392} width={44} height={7} rx={3} fill={C.dark} />
    </g>
  ),
};
type Drawing = keyof typeof drawings;

// Matched against the product's slug, so new products get a sensible drawing too.
const matches: [RegExp, Drawing][] = [
  [/(^|-)(mic|mics|microphone)(-|$)/, "mic"],
  [/earbud|buds|earphone/, "earbuds"],
  [/headphone|headset/, "headphones"],
  [/soundbar/, "soundbar"],
  [/speaker/, "speaker"],
  [/watch/, "watch"],
  [/band|tracker/, "band"],
  [/power-?bank/, "powerbank"],
  [/stand|dock|wireless-charg/, "stand"],
  [/car-charger/, "carcharger"],
  [/charger|adapter/, "charger"],
  [/lamp|light|bulb/, "lamp"],
  [/plug|socket/, "plug"],
  [/keyboard/, "keyboard"],
  [/hub/, "hub"],
];
const byCategory: Record<string, Drawing | undefined> = { earbuds: "earbuds", headsets: "headphones", mics: "mic", speakers: "speaker", chargers: "charger", watches: "watch" };

export function ProductArt({
  product,
  variant = 0,
  priority = false,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  bare = false,
}: {
  product: ProductArtInfo;
  variant?: number;
  priority?: boolean;
  sizes?: string;
  /** Draw without a background, to sit on a coloured section. */
  bare?: boolean;
}) {
  const images = productImages(product);
  const src = images[Math.min(variant, images.length - 1)];
  if (src) {
    return (
      <Image
        src={src}
        alt={variant ? `${product.name}, detail` : product.name}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }

  const drawing = matches.find(([re]) => re.test(product.slug))?.[1] ?? byCategory[product.category] ?? "charger";
  const transform = variant === 1 ? "translate(200 250) scale(1.4) translate(-200 -235)" : variant === 2 ? "rotate(-14 200 250)" : undefined;

  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label={`Illustration of ${product.name}`} style={{ background: bare ? undefined : `color-mix(in srgb, ${product.tint} 30%, var(--color-cream))` }}>
      <ellipse cx={200} cy={446} rx={126} ry={10} fill="#2a2320" opacity={variant ? 0 : 0.1} />
      <g transform={transform}>{drawings[drawing]}</g>
    </svg>
  );
}

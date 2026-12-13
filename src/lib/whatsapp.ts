import { site } from "./site";

/** Opens a chat with the shop, with the message already typed. The customer still presses send. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const helloMessage = `Hi ${site.name}, I have a question.`;

export const scrapMessage = [
  `Hi ${site.name}, I want to sell a scrap mobile.`,
  "",
  "Brand and model: ",
  "Does it turn on? ",
  "Damage: ",
  "",
  "I'll send photos of the front and back here.",
].join("\n");

export function repairMessage(r: { model: string; service: string; note?: string }) {
  return [
    `Hi ${site.name}, I need a mobile repair.`,
    "",
    `Phone: ${r.model}`,
    `Repair: ${r.service}`,
    ...(r.note ? [`Details: ${r.note}`] : []),
  ].join("\n");
}

import { site } from "./site";

/** Opens a chat with the message already typed; the sender still presses send. Goes to the shop unless told otherwise. */
export function whatsappLink(message: string, to: string = site.whatsapp) {
  return `https://wa.me/${to}?text=${encodeURIComponent(message)}`;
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

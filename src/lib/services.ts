// SAMPLE repairs and starting prices. Replace them with your real ones.
export type Service = { name: string; text: string; from: number };

export const services: Service[] = [
  { name: "Screen replacement", text: "Cracked glass, lines on the display or touch not responding.", from: 1499 },
  { name: "Battery replacement", text: "Drains fast, swells or shuts down early.", from: 799 },
  { name: "Charging port", text: "Loose cable, slow charging or no charging at all.", from: 499 },
  { name: "Speaker or mic", text: "Callers can't hear you, or you can't hear them.", from: 499 },
  { name: "Camera", text: "Blurry photos, a black screen or cracked camera glass.", from: 899 },
  { name: "Water damage", text: "Switch the phone off, don't charge it, and message us.", from: 999 },
  { name: "Software problem", text: "Stuck on the logo, restarting or running slowly.", from: 399 },
];

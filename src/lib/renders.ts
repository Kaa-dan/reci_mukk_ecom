/** Uploaded photos for a product, main one first. Empty when there are none (ProductArt then draws the gadget). */
export function productImages(p: { image?: string; images?: string[] }): string[] {
  if (p.images?.length) return p.images;
  return p.image ? [p.image] : [];
}

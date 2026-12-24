const RELATED_CATEGORY_SLUGS: Readonly<Record<string, readonly string[]>> = {
  automation: ["product-design", "engineering"],
  brand: ["websites", "design-systems"],
  "design-systems": ["product-design", "brand"],
  ecommerce: ["engineering", "websites"],
  engineering: ["websites", "ecommerce"],
  "product-design": ["design-systems", "engineering"],
  "studio-practice": ["websites", "brand"],
  websites: ["studio-practice", "engineering"],
};

export function relatedCategorySlugs(slug: string): readonly string[] {
  return RELATED_CATEGORY_SLUGS[slug] ?? [];
}

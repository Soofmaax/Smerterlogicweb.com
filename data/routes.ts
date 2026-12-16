// Central list of available routes to control header navigation visibility.
// Keep in sync when adding/removing pages.
//
// French routes (slugs without leading slash)
export const availablePathsFR = new Set<string>([
  "", // home
  "projets",
  "services",
  "a-propos",
  "engagement-associatif",
  "contact",
  "blog",
  // Other pages that exist but are not in the main nav:
  "faq",
  "candidature-association",
  "mentions-legales",
  "politique-de-confidentialite",
  "securite",
  "cgv",
  "merci",
]);

// English routes (slugs without leading /en prefix)
export const availablePathsEN = new Set<string>([
  "", // home
  "projects",
  "services",
  "about",
  "nonprofit-commitment",
  "contact",
  "blog",
  // Other pages that exist but are not in the main nav:
  "legal-notice",
  "privacy-policy",
  "security",
  "terms-of-sale",
  "association-application",
  "faq",
  "thank-you",
]);

// Slug mapping for language switch (first path segment only)
// FR slug (without leading slash) -> EN slug (without leading /en prefix)
export const frToEnSlugMap: Record<string, string> = {
  "": "",
  "projets": "projects",
  "services": "services",
  "a-propos": "about",
  "engagement-associatif": "nonprofit-commitment",
  "contact": "contact",
  "mentions-legales": "legal-notice",
  "politique-de-confidentialite": "privacy-policy",
  "merci": "thank-you",
  "securite": "security",
  "blog": "blog",
  "cgv": "terms-of-sale",
  "faq": "faq",
  "candidature-association": "association-application",
};

export const enToFrSlugMap: Record<string, string> = Object.fromEntries(
  Object.entries(frToEnSlugMap).map(([fr, en]) => [en, fr]),
);

// A translated article may use a different slug, or not have a translation.
const translatedBlogPaths = new Map([
  ["/blog/bms-ventousage-site-vitrine", "/en/blog/bms-ventousage-service-website"],
  ["/blog/cafe-de-papa-boutique-woocommerce", "/en/blog/cafe-de-papa-woocommerce-store"],
]);
const frenchOnlyBlogPaths = new Set([
  "/blog/archives",
  "/blog/charlotte-fleury-site-vitrine",
  "/blog/fiche-google-ou-site-web-commerce",
]);
const reverseBlogPaths = new Map(
  [...translatedBlogPaths].map(([fr, en]) => [en, fr]),
);

/**
 * Compute the counterpart path when switching locales, preserving sub-paths
 * unless the translated article uses a different path.
 *
 * Examples:
 *  - "/blog"       -> "/en/blog"
 *  - "/en/blog"    -> "/blog"
 *  - "/projets/a"  -> "/en/projects/a"
 *  - "/en/about/x" -> "/a-propos/x"
 */
export function switchLocalePath(path: string): string {
  const normalized = path === "/" ? path : path.replace(/\/+$/, "");
  const exact = translatedBlogPaths.get(normalized) ?? reverseBlogPaths.get(normalized);
  if (exact) return exact;
  if (frenchOnlyBlogPaths.has(normalized)) return "/en/blog";
  if (normalized === "/creation-site-internet/paris") return "/en/services";

  const isEnglish = normalized === "/en" || normalized.startsWith("/en/");
  const p = isEnglish ? normalized.slice(3) || "/" : normalized;
  const parts = p.split("/").filter(Boolean);
  const first = parts[0] || "";
  const rest = parts.slice(1).join("/");

  if (isEnglish) {
    // EN -> FR
    const mapped = enToFrSlugMap[first] ?? first;
    const base = mapped ? `/${mapped}` : "/";
    return rest ? `${base}/${rest}` : base;
  }

  // FR -> EN
  const mapped = frToEnSlugMap[first] ?? first;
  const base = mapped ? `/en/${mapped}` : "/en";
  return rest ? `${base}/${rest}` : base;
}
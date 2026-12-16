const domain = "smarterlogicweb.com";
const canonicalHost = `www.${domain}`;
const canonicalOrigin = `https://${canonicalHost}`;
const publicPages = new Set([
  "/", "/services", "/projets", "/a-propos", "/contact", "/engagement-associatif",
  "/creation-site-internet/paris",
  "/en", "/en/services", "/en/projects", "/en/about", "/en/contact", "/en/nonprofit-commitment",
  // Only original, reviewed articles and their curated hubs. The legacy archive remains noindex.
  "/blog", "/blog/bms-ventousage-site-vitrine", "/blog/cafe-de-papa-boutique-woocommerce",
  "/blog/fiche-google-ou-site-web-commerce",
  "/blog/charlotte-fleury-site-vitrine",
  "/en/blog", "/en/blog/bms-ventousage-service-website", "/en/blog/cafe-de-papa-woocommerce-store",
]);

export function getIndexingRoute(request, env) {
  const url = new URL(request.url);
  if (env.SLW_PUBLIC_INDEXING !== "on" || !["GET", "HEAD"].includes(request.method)) return null;
  if (url.protocol !== "https:" || url.port) return null;
  if (url.hostname === domain && (publicPages.has(url.pathname) || ["/robots.txt", "/sitemap.xml"].includes(url.pathname))) {
    // Drop query parameters so this redirect cannot expose or preserve private query data.
    return new Response(null, { status: 308, headers: { Location: canonicalOrigin + url.pathname } });
  }
  if (url.hostname !== canonicalHost) return null;
  if (url.pathname === "/robots.txt") {
    return new Response(request.method === "HEAD" ? null : `User-agent: *\nAllow: /\nSitemap: ${canonicalOrigin}/sitemap.xml\n`, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    const urls = [...publicPages].map(path => `  <url><loc>${canonicalOrigin}${path}</loc></url>`).join("\n");
    return new Response(request.method === "HEAD" ? null : `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
      headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  return publicPages.has(url.pathname) ? "public-page" : null;
}

export function enableIndexingOnPublicResponse(request, response, createRewriter = () => new HTMLRewriter()) {
  if (response.status !== 200 || !response.headers.get("content-type")?.startsWith("text/html")) return response;
  const headers = new Headers(response.headers);
  headers.delete("X-Robots-Tag");
  headers.set("Cache-Control", "no-store");
  headers.delete("content-length");
  headers.delete("etag");
  const page = new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  if (request.method === "HEAD") return page;

  const removePreviewDirective = {
    element(element) {
      // Remove only the inherited preview directive, not page-specific or crawler-specific restrictions.
      const content = element.getAttribute("content")?.toLowerCase().split(",").map(value => value.trim()).sort().join(",");
      if (content === "nofollow,noindex") element.remove();
    },
  };
  return createRewriter().on('meta[name="robots"]', removePreviewDirective).transform(page);
}

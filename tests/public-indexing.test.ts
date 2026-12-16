import { blogPath, caseKeys, casePath } from "@/config/blog-cases";
import { localBusinessGuide } from "@/config/blog-guides";
import { charlotteCasePath } from "@/config/blog-charlotte";
import { parisShowcase } from "@/config/paris-showcase";
import { describe, expect, it } from "vitest";
import { getIndexingRoute, enableIndexingOnPublicResponse } from "../public-indexing.js";

const on = { SLW_PUBLIC_INDEXING: "on" };
const canonical = "https://www.smarterlogicweb.com";
const get = (path: string, origin = canonical) => new Request(origin + path);
describe("Public indexing rollout", () => {
  it("is disabled by default and never exposes preview or other arbitrary domains", () => {
    for (const path of ["/", "/robots.txt", "/sitemap.xml"]) {
      expect(getIndexingRoute(get(path), {})).toBeNull();
      expect(getIndexingRoute(get(path, "https://slw-test.workers.dev"), on)).toBeNull();
      expect(getIndexingRoute(get(path, "https://not-smarterlogicweb.com"), on)).toBeNull();
    }
  });

  it("makes only the agreed public pages and sitemap eligible", async () => {
    expect(getIndexingRoute(get("/services"), on)).toBe("public-page");
    for (const path of ["/merci", "/api/contact", "/carte-contact", "/studio", "/blog/unreviewed", "/blog/archives", "/en/blog/archives", "/blog/cout-site-vitrine-2025", "/unknown"]) {
      expect(getIndexingRoute(get(path), on)).toBeNull();
    }
    const sitemap = getIndexingRoute(get("/sitemap.xml"), on);
    expect(sitemap).toBeInstanceOf(Response);
    const xml = await (sitemap as Response).text();
    expect(xml.match(/<loc>/g)).toHaveLength(21);
    for (const locale of ["fr", "en"] as const) {
      for (const path of [blogPath(locale), ...caseKeys.map(key => casePath(key, locale))]) {
        expect(getIndexingRoute(get(path), on)).toBe("public-page");
        expect(xml).toContain(`<loc>${canonical}${path}</loc>`);
        expect(getIndexingRoute(get(path, "https://slw-test.workers.dev"), on)).toBeNull();
      }
    }
    expect(getIndexingRoute(get(localBusinessGuide.path), on)).toBe("public-page");
    expect(xml).toContain(`<loc>${canonical}${localBusinessGuide.path}</loc>`);
    expect(getIndexingRoute(get(localBusinessGuide.path, "https://slw-test.workers.dev"), on)).toBeNull();
    expect(getIndexingRoute(get("/en" + localBusinessGuide.path), on)).toBeNull();
    expect(getIndexingRoute(get(charlotteCasePath), on)).toBe("public-page");
    expect(xml).toContain(`<loc>${canonical}${charlotteCasePath}</loc>`);
    expect(getIndexingRoute(get(charlotteCasePath, "https://slw-test.workers.dev"), on)).toBeNull();
    expect(getIndexingRoute(get("/en" + charlotteCasePath), on)).toBeNull();
    expect(getIndexingRoute(get(parisShowcase.path), on)).toBe("public-page");
    expect(xml).toContain(`<loc>${canonical}${parisShowcase.path}</loc>`);
    expect(getIndexingRoute(get(parisShowcase.path, "https://slw-test.workers.dev"), on)).toBeNull();
    expect(getIndexingRoute(get("/creation-site-internet/niort"), on)).toBeNull();
    expect(xml).not.toContain("/archives");
    expect(xml).not.toContain("/merci");
    const robots = getIndexingRoute(get("/robots.txt"), on);
    expect(await (robots as Response).text()).toContain(`Sitemap: ${canonical}/sitemap.xml`);
  });

  it("redirects the apex to the canonical public URL without copying query parameters", () => {
    const response = getIndexingRoute(get("/contact?private=value", "https://smarterlogicweb.com"), on) as Response;
    expect(response.status).toBe(308);
    expect(response.headers.get("Location")).toBe(canonical + "/contact");
    expect(getIndexingRoute(get("/api/contact", "https://smarterlogicweb.com"), on)).toBeNull();
  });

  it("opens only successful HTML and preserves its body and other headers", async () => {
    const html = '<meta name="robots" content="noindex">';
    const headers = { "Content-Type": "text/html", "X-Robots-Tag": "noindex", "X-Other": "keep" };
    const opened = enableIndexingOnPublicResponse(new Response(html, { headers }));
    expect(opened.headers.get("X-Robots-Tag")).toBeNull();
    expect(opened.headers.get("Cache-Control")).toBe("no-store");
    expect(opened.headers.get("X-Other")).toBe("keep");
    expect(await opened.text()).toBe(html);

    const missing = new Response("Not found", { status: 404, headers });
    expect(enableIndexingOnPublicResponse(missing)).toBe(missing);
    const data = new Response("{}", { headers: { "Content-Type": "application/json" } });
    expect(enableIndexingOnPublicResponse(data)).toBe(data);
  });
});

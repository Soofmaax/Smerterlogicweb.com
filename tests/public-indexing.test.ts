import { blogPath, caseKeys, casePath } from "@/config/blog-cases";
import { localBusinessGuide } from "@/config/blog-guides";
import { charlotteCasePath } from "@/config/blog-charlotte";
import { parisShowcase } from "@/config/paris-showcase";
import { describe, expect, it, vi } from "vitest";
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

  it("only removes inherited preview metadata on successful HTML responses", () => {
    const transform = vi.fn((response: Response) => response);
    const rewriter = { on: vi.fn().mockReturnValue({ transform }) };
    const response = enableIndexingOnPublicResponse(get("/contact"), new Response("html", {
      headers: { "Content-Type": "text/html", "X-Robots-Tag": "noindex, nofollow", "X-Other": "keep" },
    }), () => rewriter as never);
    expect(response.headers.get("X-Robots-Tag")).toBeNull();
    expect(response.headers.get("X-Other")).toBe("keep");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    const handler = rewriter.on.mock.calls[0][1];
    const remove = vi.fn();
    handler.element({ getAttribute: () => "noindex, nofollow", remove });
    handler.element({ getAttribute: () => "noindex", remove });
    expect(remove).toHaveBeenCalledTimes(1);

    const missing = new Response("Not found", { status: 404, headers: { "Content-Type": "text/html", "X-Robots-Tag": "noindex" } });
    expect(enableIndexingOnPublicResponse(get("/404"), missing)).toBe(missing);
  });
});

import worker from "./.open-next/worker.js";
import { getIndexingRoute, enableIndexingOnPublicResponse } from "./public-indexing.js";


const icons = new Map([
  ["/icon", 32], ["/apple-icon", 180], ["/icon-192", 192], ["/icon-512", 512],
]);
const disabled = new Set(["/api/contact", "/api/subscribe", "/api/pdf/send", "/api/csp-report"]);

export default {
  async fetch(request, env, ctx) {
    const pathname = new URL(request.url).pathname.replace(/\/$/, "");
    if (pathname === "/site.webmanifest") {
      return new Response(null, { status: 308, headers: {
        Location: "/manifest.webmanifest", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow",
      } });
    }
    const iconSize = icons.get(pathname);
    if (iconSize && ["GET", "HEAD"].includes(request.method)) {
      const url = new URL(request.url);
      url.pathname = "/preview-icons/" + iconSize + ".png";
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (disabled.has(pathname) || (pathname === "/merci" && request.method === "POST")) {
      return new Response("Fonction désactivée en recette.", {
        status: 403,
        headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
      });
    }
    const indexingRoute = getIndexingRoute(request, env);
    if (indexingRoute instanceof Response) return indexingRoute;
    const response = await worker.fetch(request, env, ctx);
    return indexingRoute === "public-page"
      ? enableIndexingOnPublicResponse(request, response)
      : response;
  },
};

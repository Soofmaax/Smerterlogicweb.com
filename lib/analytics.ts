export function track(event: string, props?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  const provider = (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || "").toLowerCase();
  // Google measurement uses only the consent-gated, allowlisted audience tracker.
  if (provider === "ga" || provider === "gtm") return;

  const DEBUG = (process.env.NEXT_PUBLIC_ANALYTICS_DEBUG || "0").trim() === "1";

  if (DEBUG) {
    try {
      // Minimal debug to help validate wiring without noisy logs in production
      // eslint-disable-next-line no-console
      console.debug("[analytics]", { provider, event, props });
    } catch {}
  }

  // Plausible
  if (provider === "plausible") {
    const plausible = (window as any).plausible;
    if (typeof plausible === "function") {
      plausible(event, props ? { props } : undefined);
    }
    return;
  }

  // Umami
  if (provider === "umami") {
    const umami = (window as any).umami;
    if (typeof umami === "function") {
      try {
        // Standard event, props ignored by umami default API
        umami.track(event);
      } catch {
        // no-op
      }
    }
    return;
  }


}
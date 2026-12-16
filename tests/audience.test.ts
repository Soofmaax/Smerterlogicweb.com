import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  analyticsLocation, CONSENT_COOKIE, contactMethod, createAudienceTracker,
  getAudienceChoice, saveAudienceChoice,
} from "@/lib/audience";

import { track } from "@/lib/analytics";

const id = "GTM-LOCALTEST";
const script = () => document.querySelector<HTMLScriptElement>("#slw-gtm");
const events = () => ((window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer || [])
  .filter(row => typeof row.event === "string" && ["slw_page_view", "slw_contact_click"].includes(row.event));

describe("analytics GA4 without pre-consent collection", () => {
  beforeEach(() => {
    document.cookie = CONSENT_COOKIE + "=; Max-Age=0; Path=/";
    delete (window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer;
    script()?.remove();
  });
  afterEach(() => script()?.remove());

  it("does not load or emit without affirmative consent", () => {
    const tracker = createAudienceTracker(id);
    expect(getAudienceChoice()).toBe(null);
    tracker.setAllowed(false);
    tracker.page("https://www.smarterlogicweb.com/");
    tracker.contact("https://wa.me/123", "https://www.smarterlogicweb.com/");
    expect(script()).toBeNull();
    expect(events()).toHaveLength(0);
    saveAudienceChoice(false);
    tracker.setAllowed(false);
    expect(getAudienceChoice()).toBe(false);
    expect(script()).toBeNull();
  });

  it("loads once and ignores query/hash while avoiding duplicate page views", () => {
    saveAudienceChoice(true);
    const tracker = createAudienceTracker(id);
    tracker.setAllowed(true);
    tracker.page("https://www.smarterlogicweb.com/?email=sample#section");
    tracker.setAllowed(true);
    tracker.page("https://www.smarterlogicweb.com/?foo=bar");
    tracker.page("https://www.smarterlogicweb.com/contact");
    expect(document.querySelectorAll("#slw-gtm")).toHaveLength(1);
    expect(script()?.src).toBe("https://www.googletagmanager.com/gtm.js?id=" + id);
    expect(events().map(row => row.slw_page_location)).toEqual([
      "https://www.smarterlogicweb.com/", "https://www.smarterlogicweb.com/contact",
    ]);
  });

  it("sends a method instead of a destination and stops after withdrawal", () => {
    saveAudienceChoice(true);
    const tracker = createAudienceTracker(id);
    tracker.setAllowed(true);
    tracker.contact("https://wa.me/12345?text=privé", "https://example.test/contact?name=Alice");
    tracker.contact("mailto:test@example.test?subject=secret", "https://example.test/contact");
    tracker.contact("https://wa.me.example.test/12345", "https://example.test/contact");
    expect(events().map(row => row.slw_contact_method)).toEqual(["whatsapp", "email"]);
    expect(JSON.stringify(events())).not.toMatch(/12345|privé|Alice|secret|mailto:/);
    saveAudienceChoice(false);
    tracker.setAllowed(false);
    tracker.page("https://example.test/after");
    tracker.contact("https://wa.me/12345", "https://example.test/contact");
    expect(getAudienceChoice()).toBe(false);
    expect(events()).toHaveLength(2);
  });

  it("does not allow generic application tracking to send arbitrary GA4 payloads", () => {
    vi.stubEnv("NEXT_PUBLIC_ANALYTICS_PROVIDER", "gtm");
    try {
      saveAudienceChoice(true);
      createAudienceTracker(id).setAllowed(true);
      track("arbitrary_event", { email: "private@example.test" });
      expect(events()).toHaveLength(0);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("rejects invalid IDs, unknown domains and raw location queries", () => {
    saveAudienceChoice(true);
    createAudienceTracker("GT-EXAMPLE").setAllowed(true);
    expect(script()).toBeNull();
    expect(contactMethod("https://example.test/?x=wa.me")).toBeNull();
    expect(analyticsLocation("https://example.test/contact?query=foo#fragment"))
      .toBe("https://example.test/contact");
  });
});

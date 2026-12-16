import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MaintenanceOfferPrice } from "@/components/site/maintenance-offer-price";

describe("MaintenanceOfferPrice", () => {
  it("shows a one-off €99 price excluding tax in French", () => {
    const html = renderToStaticMarkup(<MaintenanceOfferPrice />);
    expect(html).toMatch(/99\s+€ HT/);
    expect(html).toContain("sans abonnement");
  });

  it("preserves the amount and tax qualification in English", () => {
    const html = renderToStaticMarkup(<MaintenanceOfferPrice en />);
    expect(html).toContain("€99 excl. VAT");
    expect(html).toContain("no subscription");
  });
});

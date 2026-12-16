import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MaintenanceOfferPrice } from "@/components/site/maintenance-offer-price";

describe("MaintenanceOfferPrice", () => {
  it("shows a one-off €99 price excluding tax in French", () => {
    const html = render(<MaintenanceOfferPrice />).container.textContent;
    expect(html).toMatch(/99\s+€ HT/);
    expect(html).toContain("sans abonnement");
  });

  it("preserves the amount and tax qualification in English", () => {
    const html = render(<MaintenanceOfferPrice en />).container.textContent;
    expect(html).toContain("€99 excl. VAT");
    expect(html).toContain("no subscription");
  });
});

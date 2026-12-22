import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import Home from "@/app/page";
import Services from "@/app/services/page";
import { ParisShowcase } from "@/components/site/paris-showcase";
import { absoluteUrl } from "@/config/site";
import { MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX } from "@/config/service-update";

function schemas(element: React.ReactElement) {
  const { container } = render(element);
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]'),
    node => JSON.parse(node.textContent!));
}

it.each([
  [Services, ["/"]],
  [ParisShowcase, ["/", "/services"]],
] as const)("uses absolute breadcrumb URLs and keeps the final label", (Page, paths) => {
  const list = schemas(<Page />).find(item => item["@type"] === "BreadcrumbList");
  expect(list.itemListElement.map((item: { item?: string }) => item.item))
    .toEqual([...paths.map(absoluteUrl), undefined]);
});

it("reserves the tax-exclusive price for the one-off update", () => {
  const service = schemas(<Services />).find(item => item["@type"] === "Service");
  expect(service.url).toBe(absoluteUrl("/services#accompagnement"));
  expect(service.offers.priceSpecification).toMatchObject({
    price: MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX, priceCurrency: "EUR", valueAddedTaxIncluded: false,
  });
  const paris = schemas(<ParisShowcase />).find(item => item["@type"] === "Service");
  expect(paris.areaServed.name).toBe("Paris");
  expect(paris).not.toHaveProperty("offers");
});

it("links each French project to a relevant offer", () => {
  const { container } = render(<Home />);
  for (const [id, href] of Object.entries({
    bms: "/services#vitrine", cafe: "/services#boutique", charlotte: "/creation-site-internet/paris",
  })) {
    expect(container.querySelector(`#${id} a[href="${href}"]`)).toBeTruthy();
  }
});

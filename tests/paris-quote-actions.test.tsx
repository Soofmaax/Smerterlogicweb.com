import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ParisShowcase } from "@/components/site/paris-showcase";
import { CONTACT_EMAIL, PHONE_NUMBER_PUBLIC } from "@/config/site";

it("offers an editable WhatsApp quote and independent contact alternatives", () => {
  render(<ParisShowcase />);
  const quote = screen.getByRole("link", { name: "Demander un devis sur WhatsApp" });
  const destination = new URL(quote.getAttribute("href")!);
  expect(destination.origin).toBe("https://wa.me");
  expect(destination.pathname).toBe("/" + PHONE_NUMBER_PUBLIC.replace(/\D/g, ""));
  expect(destination.searchParams.get("text")).toBe(
    "Bonjour, j’aimerais un devis pour un site vitrine à Paris. Mon activité : … J’ai déjà un site / je pars de zéro. Merci !",
  );
  expect(screen.getByRole("link", { name: "Écrire par e-mail" })).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
  expect(screen.getByRole("link", { name: "Page Contact" })).toHaveAttribute("href", "/contact");
});

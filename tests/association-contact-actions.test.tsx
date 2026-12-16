import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL, PHONE_NUMBER_PUBLIC } from "@/config/site";
import { AssociationContactActions } from "@/components/site/association-contact-actions";

describe("Direct association contact", () => {
  it.each([
    ["fr", "Écrire par e-mail", "Écrire sur WhatsApp", "Projet associatif"],
    ["en", "Send an email", "Message on WhatsApp", "Nonprofit project"],
  ] as const)("offers email and WhatsApp in %s without a web form", (locale, email, whatsapp, subject) => {
    const { container } = render(<AssociationContactActions locale={locale} />);
    const mailto = screen.getByRole("link", { name: email }).getAttribute("href");
    expect(mailto?.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true);
    expect(decodeURIComponent(mailto || "")).toContain(subject);
    expect(screen.getByRole("link", { name: whatsapp })).toHaveAttribute(
      "href", `https://wa.me/${PHONE_NUMBER_PUBLIC.replace(/[^\d]/g, "")}`,
    );
    expect(screen.getByText(CONTACT_EMAIL, { exact: false })).toBeVisible();
    expect(container.querySelector("form")).toBeNull();
  });
});

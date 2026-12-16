import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, PHONE_NUMBER_PUBLIC } from "@/config/site";

const text = {
  fr: {
    subject: "Projet associatif – Smarter Logic Web",
    email: "Écrire par e-mail",
    whatsapp: "Écrire sur WhatsApp",
    prompt: "Indiquez le nom de votre association, ce dont vous avez besoin et le lien de votre site si vous en avez un.",
    fallback: "Vous pouvez aussi copier cette adresse :",
  },
  en: {
    subject: "Nonprofit project – Smarter Logic Web",
    email: "Send an email",
    whatsapp: "Message on WhatsApp",
    prompt: "Tell us your nonprofit’s name, what you need, and your website address if you have one.",
    fallback: "You can also copy this address:",
  },
} as const;

export function AssociationContactActions({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const copy = text[locale];
  const emailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(copy.subject)}`;
  const whatsappHref = `https://wa.me/${PHONE_NUMBER_PUBLIC.replace(/[^\d]/g, "")}`;

  return (
    <div className="mt-5 space-y-3">
      <p className="text-sm text-foreground/80">{copy.prompt}</p>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <a href={emailHref}>{copy.email}</a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a href={whatsappHref}>{copy.whatsapp}</a>
        </Button>
      </div>
      <p className="break-words text-sm text-foreground/80">{copy.fallback} {CONTACT_EMAIL}</p>
    </div>
  );
}

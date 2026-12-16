import { MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX } from "@/config/service-update";
import { MaintenanceOfferPrice } from "@/components/site/maintenance-offer-price";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { TrackedLink } from "@/components/site/tracked-link";
import { BookingButton } from "@/components/site/booking-modal";
import { FinalCTA } from "@/components/site/final-cta";
import { Particles } from "@/components/site/particles";
import { GoogleReviewsBadge } from "@/components/site/google-reviews";
import { QuickLinksEN } from "@/components/site/quick-links-en";
import { SITE_URL, CONTACT_EMAIL, BRAND_NAME } from "@/config/site";

const servicesTitle = "Website updates for local businesses";
const servicesDescription = `Update your website and Google Business Profile: hours, information and photos. One-off service at €${MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX} excl. VAT. New websites and redesigns quoted separately.`;

export const metadata = {
  title: servicesTitle,
  description: servicesDescription,
  alternates: {
    canonical: "/en/services",
    languages: {
      "en-US": "/en/services",
      "fr-FR": "/services",
    },
  },
  openGraph: {
    url: `${SITE_URL}/en/services`,
    title: `${servicesTitle} | ${BRAND_NAME}`,
    description: servicesDescription,
  },
};

export default function ServicesPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-gradient-animated absolute inset-0 rounded-[28px] opacity-60" />
        <Particles />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        <Badge variant="secondary" className="px-3 py-1">
          Offer
        </Badge>
        <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight md:text-5xl">
          Website updates for local businesses
        </h1>
        <p className="mt-4 text-foreground/80">
          Keep your hours, information and photos up to date on your website and on Google. Need a new site or a redesign? Ask for a separate quote.
        </p>
        <Button asChild className="mt-5">
          <Link href="#accompagnement">See the €{MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX} excl. VAT offer</Link>
        </Button>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div
          id="vitrine"
          className="rounded-[28px] card-elevated border bg-card p-6 shadow-sm scroll-mt-28"
        >
          <h3 className="font-heading text-xl font-semibold">Fast showcase site</h3>
          <ul className="mt-3 list-disc pl-5 text-sm leading-relaxed text-foreground/80">
            <li>Next.js + Tailwind CSS</li>
            <li>Core pages: Home, Services, About, Contact</li>
            <li>Technical SEO, Lighthouse performance</li>
            <li>Quoted individually</li>
          </ul>
        </div>
        <div
          id="refonte"
          className="rounded-[28px] card-elevated border bg-card p-6 shadow-sm scroll-mt-28"
        >
          <h3 className="font-heading text-xl font-semibold">Redesign & optimisation</h3>
          <ul className="mt-3 list-disc pl-5 text-sm leading-relaxed text-foreground/80">
            <li>UX, accessibility (WCAG) and performance audits</li>
            <li>Cleaner design, stronger visual hierarchy</li>
            <li>Review of search visibility</li>
            <li>Quoted individually</li>
          </ul>
        </div>
        <div
          id="accompagnement"
          className="rounded-[28px] card-elevated border bg-card p-6 shadow-sm scroll-mt-28"
        >
          <h3 className="font-heading text-xl font-semibold">
            Website and Google Business Profile update
          </h3>
          <MaintenanceOfferPrice en />
          <ul className="mt-3 list-disc pl-5 text-sm leading-relaxed text-foreground/80">
            <li>One existing page and one Google Business Profile.</li>
            <li>Hours, information and photos updated from supplied materials.</li>
            <li>Access to both must already be available; creation and redesign are quoted separately.</li>
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            A Google Business Profile is free. The €{MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX} excl. VAT covers my work, not a Google fee.{" "}
            <a href="https://support.google.com/business/answer/7163406?hl=en" className="text-primary underline underline-offset-4">
              Google’s guidance on working with a provider
            </a>
          </p>
          <Button asChild className="mt-4" variant="outline">
            <Link href="/en/contact">Ask about a website update</Link>
          </Button>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 justify-center">
        <BookingButton className="rounded-full" size="lg" label="Discuss my project" />
        <Button asChild size="lg" className="rounded-full">
          <TrackedLink
            href={`mailto:${CONTACT_EMAIL}?subject=Web%20services%20quote`}
            eventName="cta_devis_mailto_services"
          >
            Get my free quote
          </TrackedLink>
        </Button>
        <div className="mt-2">
          <GoogleReviewsBadge />
        </div>
      </div>
      <FinalCTA language="en" />
      <QuickLinksEN />
    </section>
  );
}

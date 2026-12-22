import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { absoluteUrl, COMPANY_NAME, CONTACT_EMAIL, PHONE_NUMBER_PUBLIC } from "@/config/site";
import { MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX } from "@/config/service-update";
import { parisShowcase as copy } from "@/config/paris-showcase";

export const parisShowcaseMetadata: Metadata = {
  // Suppress the inherited directive in Next HTML and client navigation data.
  // The Worker keeps the noindex HTTP header outside the public indexing rollout.
  robots: null,
  title: copy.title,
  description: copy.description,
  alternates: { canonical: copy.path },
  twitter: { title: copy.title, description: copy.description, card: "summary_large_image", images: ["/opengraph-image"] },
  openGraph: { title: copy.title, description: copy.description, url: absoluteUrl(copy.path), locale: "fr_FR" },
};

export function ParisShowcase() {
  const whatsappUrl = new URL(`https://wa.me/${PHONE_NUMBER_PUBLIC.replace(/\D/g, "")}`);
  whatsappUrl.searchParams.set("text", copy.quoteMessage);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.title,
    description: copy.description,
    url: absoluteUrl(copy.path),
    areaServed: { "@type": "City", name: "Paris" },
    provider: { "@type": "Organization", name: COMPANY_NAME, url: absoluteUrl("/") },
  };

  return (
    <div lang="fr" className="relative mx-auto w-full max-w-5xl px-6 py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-gradient-animated absolute inset-0 -z-10 rounded-[28px] opacity-60" />
      </div>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Services", href: "/services" }, { label: "Site vitrine à Paris" }]} />
      <header className="mt-8 max-w-3xl">
        <Badge variant="secondary" className="px-3 py-1">Création de site sur devis</Badge>
        <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{copy.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-foreground/80">{copy.intro}</p>
        <Button asChild size="lg" className="mt-6 h-auto min-h-11 rounded-full whitespace-normal text-center">
          <a href={whatsappUrl.href}>{copy.action}</a>
        </Button>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>Écrire par e-mail</a>
          <Link className="underline underline-offset-4" href="/contact">Page Contact</Link>
        </p>
      </header>
      <section aria-labelledby="needs" className="mt-12 max-w-3xl">
        <h2 id="needs" className="font-heading text-2xl font-semibold">{copy.needsTitle}</h2>
        <p className="mt-3 leading-relaxed text-foreground/80">{copy.needs}</p>
      </section>
      <section aria-labelledby="examples" className="mt-12">
        <h2 id="examples" className="font-heading text-2xl font-semibold">{copy.examplesTitle}</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {copy.examples.map(item => (
            <li key={item.href} className="rounded-[28px] border bg-card p-5">
              <h3 className="font-heading text-xl font-semibold">
                <Link href={item.href} prefetch={false} className="text-primary underline underline-offset-4">{item.title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="quote" className="mt-12 rounded-[28px] border bg-card p-6">
        <h2 id="quote" className="font-heading text-2xl font-semibold">Ce qu’il me faut pour établir un devis</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/80">{copy.pitch}</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/80">
          Si vous voulez simplement actualiser une page et une fiche Google existantes,{" "}
          <Link href="/services#accompagnement" prefetch={false} className="text-primary underline underline-offset-4">
            l’offre de mise à jour à {MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX} € HT
          </Link>{" "}
          est plus adaptée.
        </p>
      </section>
    </div>
  );
}

import Link from "next/link";
import { parisShowcase } from "@/config/paris-showcase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { MaintenanceOfferPrice } from "@/components/site/maintenance-offer-price";
import { MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX, serviceUpdateCopy as copy } from "@/config/service-update";
import { SITE_URL, CONTACT_EMAIL, BRAND_NAME, COMPANY_NAME } from "@/config/site";

const servicesTitle = `Site et fiche Google • Mise à jour à ${MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX} € HT`;
const servicesDescription = `Pour votre commerce, actualisez horaires, informations et photos sur une page et une fiche Google existantes. Sans abonnement. Création de site à Paris sur devis.`;

export const metadata = {
  title: servicesTitle,
  description: servicesDescription,
  alternates: {
    canonical: "/services",
    languages: {
      "fr-FR": "/services",
      "en-US": "/en/services",
    },
  },
  twitter: { title: servicesTitle, description: servicesDescription, card: "summary_large_image", images: ["/opengraph-image"] },
  openGraph: {
    url: `${SITE_URL}/services`,
    title: `${servicesTitle} | ${BRAND_NAME}`,
    description: servicesDescription,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: copy.title,
  url: `${SITE_URL}/services#accompagnement`,
  description: copy.included.join(" "),
  offers: {
    "@type": "Offer",
    name: "Mise à jour ponctuelle sans abonnement",
    priceSpecification: {
      "@type": "PriceSpecification",
      price: MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX,
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    },
  },
  provider: {
    "@type": "Organization",
    name: COMPANY_NAME,
    url: SITE_URL,
    areaServed: "France",
  },
  areaServed: {
    "@type": "Country",
    name: "France",
  },
};


const requestLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Demande de mise à jour du site et de la fiche Google")}&body=${encodeURIComponent("Bonjour,\n\nJe souhaite mettre à jour :\nLien de mon site :\nLien de ma fiche Google :\nModifications souhaitées :\n\nMerci.")}`;

export default function ServicesPage() {
  return (
    <div className="relative mx-auto w-full max-w-6xl px-6 py-10 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-gradient-animated absolute inset-0 rounded-[28px] opacity-60" />
      </div>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Services" }]} />

      <section id="offres" className="mt-8 scroll-mt-24">
        <div id="accompagnement" className="mx-auto max-w-3xl scroll-mt-24 text-center">
          <Badge variant="secondary" className="px-3 py-1">Mise à jour ponctuelle</Badge>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{copy.title}</h1>
          <p className="mt-4 leading-relaxed text-foreground/80">{copy.intro}</p>
          <div className="mt-4"><MaintenanceOfferPrice /></div>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            {copy.disclosure}{" "}
            <a href={copy.disclosureHref} className="text-primary underline underline-offset-4">Conseils de Google sur le recours à un prestataire</a>
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="h-auto min-h-11 rounded-full whitespace-normal text-center">
              <a href={requestLink}>{copy.action}</a>
            </Button>
            <Link href="/contact" className="text-sm text-primary underline underline-offset-4">Autres moyens de contact</Link>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{copy.toSend}</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:mt-14 md:grid-cols-2">
          <section aria-labelledby="inclus" className="rounded-[28px] border bg-card p-6">
            <h2 id="inclus" className="font-heading text-2xl font-semibold">Ce qui est inclus</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-foreground/80">
              {copy.included.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section aria-labelledby="example" className="rounded-[28px] border bg-card p-6">
            <p className="text-sm font-medium text-muted-foreground">Exemple</p>
            <h2 id="example" className="mt-2 font-heading text-2xl font-semibold">{copy.exampleTitle}</h2>
            <p className="mt-4 leading-relaxed text-foreground/80">{copy.example}</p>
            <Link href="/blog/fiche-google-ou-site-web-commerce" prefetch={false} className="mt-3 inline-block text-primary underline">
              Que vérifier sur votre fiche Google et votre site avant de demander une mise à jour ?
            </Link>
          </section>
        </div>
      </section>

      <section id="processus" aria-labelledby="process-title" className="mx-auto mt-12 max-w-5xl scroll-mt-24">
        <h2 id="process-title" className="font-heading text-2xl font-semibold">Comment ça se passe</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6 leading-relaxed text-foreground/80">
          {copy.process.map(item => <li key={item}>{item}</li>)}
        </ol>
      </section>

      <section id="comparatif" aria-labelledby="quote-title" className="mx-auto mt-12 max-w-5xl scroll-mt-24">
        <h2 id="quote-title" className="font-heading text-2xl font-semibold">Ce qui passe sur devis</h2>
        <p className="mt-3 text-foreground/80">Plusieurs pages à modifier, une nouvelle fiche Google ou un projet plus complet ? Le périmètre et le prix sont définis séparément.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {copy.quotes.map(project => (
            <article id={project.id} key={project.id} className="scroll-mt-24 rounded-[28px] border bg-card p-5">
              <h3 className="font-heading text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{project.text}</p>
              {project.id === "vitrine" && (
                <Link href={parisShowcase.path} prefetch={false} className="mt-3 block text-sm text-primary underline underline-offset-4">Création de site vitrine à Paris</Link>
              )}
              {project.link && (
                <Link href={project.link} prefetch={false} className="mt-3 inline-block text-sm text-primary underline underline-offset-4">{project.label}</Link>
              )}
            </article>
          ))}
        </div>
        <Link href="/contact" className="mt-4 inline-block text-primary underline underline-offset-4">Parler d’un projet sur devis</Link>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="mx-auto mt-12 max-w-5xl scroll-mt-24">
        <h2 id="faq-title" className="font-heading text-2xl font-semibold">Questions fréquentes</h2>
        <div className="mt-4 space-y-3">
          {copy.faq.map(({ q, a }) => (
            <details key={q} className="rounded-2xl border bg-card px-5 py-4">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-3 text-foreground/80">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="zones" className="mx-auto mt-12 max-w-5xl scroll-mt-24 border-t pt-6">
        <h2 className="font-heading text-2xl font-semibold">Intervention à distance, partout en France</h2>
        <p className="mt-2 text-sm text-foreground/80">Pour décider quoi mettre à jour en premier, vous pouvez aussi lire le guide.</p>
        <Link href="/blog/fiche-google-ou-site-web-commerce" prefetch={false} className="mt-2 inline-block text-primary underline underline-offset-4">
          Fiche Google ou site web pour votre commerce ?
        </Link>
      </section>
    </div>
  );
}

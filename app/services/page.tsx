import { MaintenanceOfferPrice } from "@/components/site/maintenance-offer-price";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ServicesOffers } from "@/components/site/services-offers";
import { ServicesCompare } from "@/components/site/services-compare";
import { ServicesExtras } from "@/components/site/services-extras";
import { ServicesTimelineSimple } from "@/components/site/services-timeline-simple";
import { FAQServices } from "@/components/site/faq-services";
import { GoogleReviews, GoogleReviewsBadge } from "@/components/site/google-reviews";
import { StickyMobileCTA } from "@/components/site/sticky-mobile-cta";
import { BookingButton } from "@/components/site/booking-modal";
import { Guarantee } from "@/components/site/guarantee";
import { FinalCTA } from "@/components/site/final-cta";
import { Particles } from "@/components/site/particles";
import { RightDotsNav } from "@/components/site/right-dots-nav";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SITE_URL, CONTACT_EMAIL, BRAND_NAME, COMPANY_NAME } from "@/config/site";

const servicesTitle = "Mise à jour de site web pour commerces";
const servicesDescription = "Actualisez les horaires, infos et photos sur votre site et votre fiche Google. Prestation ponctuelle à 99 € HT. Création et refonte sur devis.";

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
  openGraph: {
    url: `${SITE_URL}/services`,
    title: `${servicesTitle} | ${BRAND_NAME}`,
    description: servicesDescription,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: ["Mise à jour de site web et fiche Google", "Création de site vitrine", "Refonte de site web"],
  provider: {
    "@type": "LocalBusiness",
    name: COMPANY_NAME,
    url: SITE_URL,
    areaServed: "France",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "France",
  },
};

export default function ServicesPage() {
  return (
    <div className="relative mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      {/* JSON-LD Service schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Hero background accents */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-gradient-animated absolute inset-0 rounded-[28px] opacity-60" />
      </div>

      {/* Right-hand dots navigation for quick section jumps */}
      <RightDotsNav
        sections={[
          { id: "offres", label: "Offres" },
          { id: "comparatif", label: "Comparatif" },
          { id: "avis", label: "Avis" },
          { id: "processus", label: "Processus" },
          { id: "faq", label: "FAQ" },
          { id: "zones", label: "Zones" },
        ]}
        offset={80}
      />

      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <Badge variant="secondary" className="px-3 py-1">
          Services
        </Badge>
        <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight md:text-5xl">
          Mise à jour de site web pour commerces
        </h1>
        <p className="mt-4 text-foreground/80">
          Gardez vos horaires, informations et photos à jour sur votre site et sur Google. Pour créer ou refaire votre site, demandez un devis séparé.
        </p>
        <Button asChild className="mt-5">
          <Link href="#accompagnement">Voir l’offre à 99 € HT</Link>
        </Button>
      </section>

      {/* Visible breadcrumbs */}
      <Breadcrumbs
        className="mt-2"
        items={[{ label: "Accueil", href: "/" }, { label: "Services" }]}
      />

      {/* Offres principales */}
      <section id="offres" className="scroll-mt-24">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [
              "vitrine",
              "Création de site vitrine",
              "Sur devis pour présenter vos services, horaires et coordonnées.",
            ],
            [
              "refonte",
              "Refonte du site",
              "Sur devis pour revoir la navigation et adapter les pages aux usages mobiles.",
            ],
            [
              "accompagnement",
              "Mise à jour de site et fiche Google",
              "Une page existante et une fiche Google : horaires, infos et photos à partir de vos éléments. Hors création et refonte.",
            ],
          ].map(([id, title, text]) => (
            <article key={id} id={id} className="scroll-mt-28 rounded-2xl border bg-card p-5">
              <h2 className="font-heading text-xl">{title}</h2>
              {id === "accompagnement" && <MaintenanceOfferPrice />}
              <p>{text}</p>
              {id === "accompagnement" && (
                <Button asChild className="mt-4" variant="outline">
                  <Link href="/contact">Parler de ma mise à jour</Link>
                </Button>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Comparatif visuel */}
      <section id="comparatif" className="mt-10 scroll-mt-24">
        <p>
          La mise à jour porte sur les éléments existants. Un projet de création ou de refonte fait
          l’objet d’un devis distinct.
        </p>
      </section>

      {/* Avis Google */}
      <section id="avis" className="mt-10 scroll-mt-24">
        <GoogleReviews title="Ils en parlent" />
      </section>

      {/* Processus de collaboration */}
      <section id="processus" className="mt-10 scroll-mt-24">
        <ServicesTimelineSimple />
      </section>

      {/* Garantie de résultat */}
      <div className="mt-10">
        <Guarantee />
      </div>

      {/* FAQ spécifique services */}
      <section id="faq" className="mt-6 scroll-mt-24">
        <FAQServices />
      </section>

      {/* Zones desservies (silo national) */}
      <section id="zones" className="mx-auto mt-6 w-full max-w-5xl px-0 py-8 scroll-mt-24">
        <div className="rounded-[28px] card-elevated border bg-card p-6 text-center">
          <h2 className="font-heading text-2xl font-semibold">Zones d’intervention (France)</h2>
          <p className="mt-2 text-foreground/80">
            Nous intervenons partout en France. Consultez la liste des villes et secteurs couverts.
          </p>
          <div className="mt-5">
            <Button asChild className="rounded-full" variant="secondary">
              <Link href="/villes-intervention">Voir toutes nos villes d’intervention</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto mt-2 w-full max-w-5xl px-0 py-12">
        <div className="rounded-[28px] card-elevated border bg-card p-6 text-center">
          <h2 className="font-heading text-2xl font-semibold">
            Pas sûr de la formule adaptée&nbsp;?
          </h2>
          <p className="mt-2 text-foreground/80">
            Envoyez-moi l’adresse de votre site, je vous aide à y voir plus clair.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BookingButton className="rounded-full" size="lg" label="Parler de mon projet" />
            <Button asChild className="rounded-full" variant="secondary">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Prendre%20rendez-vous%20t%C3%A9l%C3%A9phonique`}
              >
                Prendre rendez-vous téléphonique
              </a>
            </Button>
          </div>
          {/* Badge note Google près du CTA */}
          <div className="mt-4 flex items-center justify-center">
            <GoogleReviewsBadge />
          </div>
        </div>
      </section>

      {/* Final CTA (global) */}
      <FinalCTA />

      {/* Quick links — bottom of page */}
      <section className="mx-auto w-full max-w-3xl px-6 py-8">
        <div className="rounded-[28px] card-elevated border bg-card p-6 text-center">
          <h3 className="font-heading text-xl font-semibold">Pour approfondir</h3>
          <p className="mt-2 text-sm text-foreground/80">
            Maintenance, coûts et garanties — liens rapides :
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
            <Link href="/blog/cout-maintenance-site-web" className="text-primary hover:underline">
              Coût de la maintenance
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link
              href="/blog/contenu-forfait-maintenance-site-web"
              className="text-primary hover:underline"
            >
              Contenu d’un forfait
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/blog/frais-caches-site-internet" className="text-primary hover:underline">
              Frais cachés après la livraison
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/creation-site-internet/paris" className="text-primary hover:underline">
              Création de site internet à Paris
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/contact" className="text-primary hover:underline">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky CTA mobile */}
      <StickyMobileCTA />
    </div>
  );
}

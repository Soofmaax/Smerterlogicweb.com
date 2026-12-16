import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { MagneticZone } from "@/components/site/magnetic";
import { BadgeCheck, GraduationCap, Users } from "lucide-react";
import { AssociationsGrid } from "@/components/site/associations-grid";
import { BookingButton } from "@/components/site/booking-modal";
import { GoogleReviewsBadge } from "@/components/site/google-reviews";
import { Guarantee } from "@/components/site/guarantee";
import { FinalCTA } from "@/components/site/final-cta";
import { Particles } from "@/components/site/particles";
import { SITE_URL, CONTACT_EMAIL, BRAND_DOMAIN } from "@/config/site";

export const metadata = {
  title: `Engagement — ${BRAND_DOMAIN}`,
  description:
    "Le web au service de tous : accompagnement des associations et projets à impact avec des tarifs adaptés et une communication claire.",
  alternates: {
    canonical: "/engagement-associatif",
    languages: {
      "fr-FR": "/engagement-associatif",
      "en-US": "/en/nonprofit-commitment",
    },
  },
  openGraph: {
    url: `${SITE_URL}/engagement-associatif`,
    title: `Engagement — ${BRAND_DOMAIN}`,
    description:
      "Le web au service de tous : soutien aux associations et petites structures via des sites clairs, accessibles et performants.",
  },
};

export default function EngagementAssociatifPage() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-gradient-animated absolute inset-0 rounded-[28px] opacity-60" />
        <Particles />
      </div>

      {/* Hero */}
      <div className="mx-auto max-w-3xl text-center">
        <Badge variant="secondary" className="px-3 py-1">Engagement</Badge>
        <Reveal className="reveal-fade-up">
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight md:text-5xl">Le Web au Service de Tous</h1>
        </Reveal>
        <Reveal className="reveal-fade-up">
          <p className="mt-4 text-foreground/80">
            Parce qu&apos;une présence en ligne ne devrait pas être un luxe réservé aux grandes entreprises.
          </p>
        </Reveal>
      </div>

      {/* Vision */}
      <div className="mx-auto mt-10 max-w-4xl">
        <Reveal className="reveal-fade-up">
          <article className="rounded-[24px] border bg-card p-6">
            <h2 className="h2-underline inline-block font-heading text-3xl font-semibold md:text-4xl">Pourquoi Cet Engagement</h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">
              J&apos;ai créé smarterlogicweb avec une conviction : chaque artisan, commerce local ou association mérite un site web professionnel.
              Trop souvent, les petites structures sont exclues du numérique à cause de prix prohibitifs ou d&apos;un discours trop technique.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">
              Mon engagement : rendre le web accessible avec tarifs transparents, accompagnement humain, zéro jargon.
            </p>
          </article>
        </Reveal>
      </div>

      {/* Programme associatif */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Reveal className="reveal-fade-up md:col-span-2">
          <article className="program-highlight rounded-[24px] border bg-card p-6">
            <h3 className="font-heading text-xl font-semibold">Accompagnement des associations</h3>
            <p className="mt-2 text-sm text-foreground/80">
              Les associations, collectifs et projets à impact peuvent bénéficier de conditions adaptées (tarifs ajustés, priorisation selon les disponibilités).
            </p>
            <p className="mt-2 text-sm text-foreground/80">
              Vous portez un projet associatif qui mérite d&apos;exister en ligne ? Écrivez‑moi pour expliquer votre situation et vos besoins.
            </p>
            <div className="mt-4">
              <Button asChild className="rounded-full btn-lift" variant="secondary">
                <Link
                  href={`mailto:${CONTACT_EMAIL}?subject=Projet%20associatif`}
                >
                  Parler de mon projet associatif
                </Link>
              </Button>
            </div>
          </article>
        </Reveal>

        <Reveal className="reveal-fade-up">
          <article className="rounded-[24px] border bg-card p-6">
            <h3 className="font-heading text-xl font-semibold">Tarifs ajustés</h3>
            <p className="mt-2 text-sm text-foreground/80">
              Selon vos ressources et votre urgence, un tarif solidaire peut être proposé au cas par cas, sans promesse de volume mensuel.
            </p>
            <div className="mt-4">
              <Button asChild className="rounded-full btn-lift" variant="outline">
                <Link
                  href={`mailto:${CONTACT_EMAIL}?subject=Tarif%20adapt%C3%A9%20-%20Association`}
                >
                  Demander un tarif adapté
                </Link>
              </Button>
            </div>
          </article>
        </Reveal>
      </div>

      <section aria-labelledby="mecenat-competences" className="mt-10 rounded-[24px] border bg-card p-6">
        <h2 id="mecenat-competences" className="font-heading text-2xl font-semibold">
          Mécénat de compétences
        </h2>
        <p className="mt-3 text-foreground/80">
          Votre association porte un projet d&apos;intérêt général ? Selon le projet et mes
          disponibilités, je peux étudier la possibilité de vous offrir une prestation web dans le
          cadre d&apos;un mécénat de compétences.
        </p>
        <p className="mt-3 text-foreground/80">
          Le mécénat est distinct d&apos;une prestation facturée. Nous vérifions ensemble
          l&apos;éligibilité de l&apos;association et les modalités avant de nous engager. Si les
          conditions sont réunies, l&apos;association délivre un reçu fiscal à l&apos;entreprise
          donatrice.
        </p>
      </section>

      {/* Mes Engagements */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          {
            icon: <BadgeCheck className="h-5 w-5" />,
            title: "Tarifs Justes et Transparents",
            desc: "Prix fixes dès le départ. Pas de frais cachés. Formules pensées pour être accessibles.",
          },
          {
            icon: <GraduationCap className="h-5 w-5" />,
            title: "Transmission de Compétences",
            desc: "Formation incluse. Vous devenez autonome sur votre site. Le code vous appartient.",
          },
          {
            icon: <Users className="h-5 w-5" />,
            title: "Local et Humain",
            desc: "Priorité aux entreprises locales et circuits courts. Accompagnement personnalisé, pas de process industriel.",
          },
        ].map((c, i) => (
          <Reveal key={i} className="reveal-fade-up">
            <article
              className="rounded-[20px] card-elevated border bg-card p-6"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent">
                {c.icon}
              </div>
              <h3 className="mt-3 font-heading text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-foreground/80">{c.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Associations accompagnées */}
      {/* Pour l'instant, la liste détaillée d'associations est désactivée tant que le programme se met en place. */}

      {/* Critères de sélection */}
      <div className="mt-12">
        <Reveal className="reveal-fade-up">
          <article className="rounded-[24px] border bg-card p-6">
            <h2 className="font-heading text-2xl font-semibold">Comment Je Choisis l&apos;Association du Mois</h2>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80">
              <li>• Projet d&apos;intérêt général authentique</li>
              <li>• Impact local ou social significatif</li>
              <li>• Besoin réel d&apos;une présence web</li>
              <li>• Équipe motivée et disponible pour collaborer</li>
              <li>• Pas de discrimination (toutes causes éligibles)</li>
            </ul>
          </article>
        </Reveal>
      </div>

      {/* Garantie */}
      <div className="mt-12">
        <Guarantee />
      </div>

      {/* CTA final */}
      <div className="mt-12">
        <div className="rounded-[28px] card-elevated border bg-card p-6 text-center">
          <h2 className="font-heading text-2xl font-semibold">Votre Association Mérite d&apos;Exister en Ligne</h2>
          <MagneticZone>
            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BookingButton className="rounded-full btn-lift" label="Parler de mon projet" />
              <Button asChild className="rounded-full btn-lift" variant="cta" data-magnetic="true">
                <Link href="/candidature-association">Parler de mon projet associatif</Link>
              </Button>
              <Button asChild className="rounded-full btn-lift" variant="secondary" data-magnetic="true">
                <Link
                  href={`mailto:${CONTACT_EMAIL}?subject=Tarif%20adapt%C3%A9%20-%20Association`}
                >
                  Demander un tarif adapté
                </Link>
              </Button>
              <Button asChild className="rounded-full btn-lift" variant="outline" data-magnetic="true">
                <Link href="/services">Retour aux services classiques</Link>
              </Button>
            </div>
            <div className="mt-4 flex items-center justify-center">
              <GoogleReviewsBadge />
            </div>
          </MagneticZone>
        </div>
      </div>

      {/* Final CTA global */}
      <FinalCTA />
    </section>
  );
}
import { MaintenanceOfferPrice } from "@/components/site/maintenance-offer-price";
import { MessageSquare, Palette, Code, Rocket } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProjectCards } from "./project-cards";

export function ShopHome({ en }: { en: boolean }) {
  const contact = en ? "/en/contact" : "/contact";
  const services = en ? "/en/services" : "/services";
  const expertise = (
    <section className="mx-auto max-w-3xl py-8 text-center">
      <h2 className="font-heading text-3xl font-semibold md:text-4xl">
        {en ? "Website design for local businesses" : "Quel site choisir pour votre commerce ?"}
      </h2>
      <p className="mt-3 text-foreground/80">
        {en
          ? "From a shop window online to a product catalogue, the design starts with what your customers need to find."
          : (<>Pour présenter vos prestations et guider les clients jusqu’à votre porte, découvrez la <Link href="/creation-site-internet/paris" prefetch={false} className="underline">création de site vitrine à Paris</Link>. Pour vendre en ligne, consultez l’<Link href="/services#boutique" prefetch={false} className="underline">offre de boutique WooCommerce</Link>.</>)}
      </p>
    </section>
  );
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-6 pb-16">
      <section className={`relative isolate mx-auto py-16 md:py-24 ${en ? "max-w-3xl" : ""}`}>
        <div
          aria-hidden
          className="hero-gradient-animated pointer-events-none absolute inset-0 -z-10 rounded-[28px] opacity-70"
        />
        {en ? (
          <span className="inline-flex rounded-full border bg-card px-3 py-1 text-sm">
            Web studio
          </span>
        ) : (
          <div className="space-y-1 text-sm font-semibold tracking-[0.4em]">
            <p>SITE WEB</p>
            <p>APPLICATIONS</p>
            <p>DU PIXEL AU PAPIER</p>
          </div>
        )}
        <h1
          className={`mt-6 max-w-4xl text-balance font-heading font-bold tracking-tight ${en ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"}`}
        >
          {en
            ? "Website creation and updates for local shops"
            : "Création et mise à jour de sites web pour les commerces à Paris"}
        </h1>
        <p className="mt-5 max-w-2xl text-lg">
          {en
            ? "Help customers find your services, check opening hours and get in touch before visiting."
            : "Votre client cherche une boutique ouverte aujourd’hui, un produit à retirer ou un moyen de vous appeler ? Je crée votre site sur devis ou je mets à jour votre page et votre fiche Google."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-foreground px-8 text-background hover:bg-foreground/90"
          >
            <Link href={contact}>{en ? "Discuss my project" : "Parler de mon projet"}</Link>
          </Button>
          <Button asChild variant="secondary">
            <a href="#cases">
              {en ? "See my work" : "Voir mes réalisations"}
            </a>
          </Button>
        </div>
      </section>
      <section id="cases" className="scroll-mt-24" aria-labelledby="selected-projects">
        <h2 id="selected-projects" className="mb-5 font-heading text-3xl">
          {en ? "Selected projects" : "Réalisations"}
        </h2>
        <ProjectCards en={en} />
        <Link prefetch={false} className="mt-4 inline-block text-primary underline" href={en ? "/en/projects" : "/projets"}>
          {en ? "See all projects" : "Voir toutes les réalisations"}
        </Link>
      </section>
      {!en && expertise}
      <section className="mx-auto max-w-3xl rounded-[24px] border bg-card p-6 text-center card-elevated">
        <h2 className="font-heading text-3xl font-semibold">
          {en ? "Why a website for your shop?" : "Pourquoi un site pour votre commerce ?"}
        </h2>
        <p className="mt-3">
          {en
            ? "Before making the trip, customers can check your opening hours, browse your services and find out how to reach you."
            : "Votre fiche Google indique où vous trouver. Sur votre site, précisez par exemple quelles commandes retirer sur place, à quelle entrée et pendant quels créneaux."}
        </p>
      </section>
      {en && expertise}
      <section>
        <h2 className="mb-5 font-heading text-3xl">
          {en ? "What does your shop need?" : "De quoi votre commerce a-t-il besoin ?"}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            [
              "accompagnement",
              en
                ? "Website and Google Business Profile update"
                : "Mise à jour de site et fiche Google",
              en
                ? "One existing page and one Google Business Profile. Update hours, details and photos using supplied materials. Creation and redesign excluded."
                : "Une page existante et une fiche Google. Mise à jour des horaires, infos et photos à partir des éléments fournis. Hors création et refonte.",
            ],
            [
              "vitrine",
              en ? "Create or redesign my website" : "Créer ou refondre mon site",
              en
                ? "Quoted individually, according to the pages and content you need."
                : "Sur devis, selon les pages et contenus nécessaires.",
            ],
          ].map(([id, title, body]) => (
            <div key={id} className="rounded-[28px] border bg-card p-6">
              <h3 className="font-heading text-xl">
                <Link className="underline" href={services + "#" + id}>
                  {title}
                </Link>
              </h3>
              {id === "accompagnement" && <MaintenanceOfferPrice en={en} />}
              <p className="mt-3">{body}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-10">
        <h2 className="text-center font-heading text-3xl font-semibold">
          {en ? "How we work together" : "Les étapes de votre projet"}
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: MessageSquare, title: en ? "Discuss your needs" : "Échanger sur vos besoins" },
            { Icon: Palette, title: en ? "Plan the pages" : "Préparer les pages" },
            { Icon: Code, title: en ? "Build the website" : "Réaliser le site" },
            { Icon: Rocket, title: en ? "Review before launch" : "Vérifier avant publication" },
          ].map(({ Icon, title }) => (
            <li key={title} className="rounded-2xl border bg-card p-5">
              <Icon aria-hidden className="mb-3 h-5 w-5" />
              {title}
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-3xl">
        <h2 className="mb-5 text-center font-heading text-3xl font-semibold">
          {en ? "Frequently asked questions" : "Questions fréquentes"}
        </h2>
        <details className="rounded-2xl border bg-card p-5">
          <summary className="cursor-pointer font-semibold">
            {en
              ? "Can I start without an existing website?"
              : "Puis-je démarrer sans site existant ?"}
          </summary>
          <p className="mt-3">
            {en
              ? "Yes. Tell me about your business and the pages you need for a custom quote."
              : "Oui. Présentez votre activité et les pages souhaitées pour obtenir un devis de création."}
          </p>
        </details>
      </section>
      <section className="mx-auto max-w-3xl rounded-[28px] border bg-card p-6 text-center card-elevated">
        <h2 className="font-heading text-2xl font-semibold">
          {en ? "Tell me about your shop" : "Parlez-moi de votre commerce"}
        </h2>
        <Link className="mt-4 inline-block underline" href={contact}>
          {en ? "Contact the studio" : "Contacter le studio"}
        </Link>
      </section>
      <section className="mx-auto max-w-3xl py-6 text-center">
        <Link className="underline" href={en ? "/en/blog" : "/blog"}>
          {en ? "Read the blog" : "Lire le blog"}
        </Link>
      </section>
    </div>
  );
}

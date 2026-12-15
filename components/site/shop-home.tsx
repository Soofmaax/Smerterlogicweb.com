import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProjectCards } from "./project-cards";

export function ShopHome({ en }: { en: boolean }) {
  const contact = en ? "/en/contact" : "/contact";
  const services = en ? "/en/services" : "/services";
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 py-12 md:py-20">
      <section className="hero-gradient-animated rounded-[28px] border p-6 md:p-12">
        <h1 className="max-w-4xl font-heading text-4xl font-bold tracking-tight md:text-6xl">
          {en
            ? "Website creation and updates for local shops"
            : "Création et mise à jour de sites web pour les commerces de proximité"}
        </h1>
        <p className="mt-5 max-w-2xl text-lg">
          {en
            ? "Help customers find your services, check opening hours and get in touch before visiting."
            : "Présentez vos services, affichez vos horaires et donnez à vos clients un moyen simple de vous contacter avant leur visite."}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="cta">
            <Link href={contact}>{en ? "Discuss my project" : "Parler de mon projet"}</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href={en ? "/en/projects" : "/projets"}>
              {en ? "See my work" : "Voir mes réalisations"}
            </Link>
          </Button>
        </div>
      </section>
      <section id="cases" className="scroll-mt-24">
        <h2 className="mb-5 font-heading text-3xl">{en ? "Selected projects" : "Réalisations"}</h2>
        <ProjectCards en={en} />
      </section>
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
                ? "€99 for one existing page and one Google Business Profile. Update hours, details and photos using supplied materials. Creation and redesign excluded. Tax treatment to be confirmed before publication."
                : "99 € pour une page existante et une fiche Google. Mise à jour des horaires, infos et photos à partir des éléments fournis. Hors création et refonte. Prix HT ou TTC à confirmer avant publication.",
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
              <p className="mt-3">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

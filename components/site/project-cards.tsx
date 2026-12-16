import Link from "next/link";
import { casePath, getCase } from "@/config/blog-cases";
import { charlotteCase, charlotteCasePath } from "@/config/blog-charlotte";

export function ProjectCards({ en, full = false }: { en: boolean; full?: boolean }) {
  const language = en ? "en" : "fr";
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <article id="bms" className="scroll-mt-32 card-elevated rounded-[28px] border bg-card p-6">
        <h3 className="font-heading text-2xl">BMS Ventousage</h3>
        <p className="my-4">
          {en
            ? "A business website presenting street reservation and logistics services for film shoots and events."
            : "Un site vitrine qui présente les prestations de ventousage et de logistique pour les tournages et les événements."}
        </p>
        <Link prefetch={full ? undefined : false} href={casePath("bms", language)} className="mb-2 block text-primary underline">
          {en ? "Read the BMS Ventousage case study" : "Lire le cas BMS Ventousage"}
        </Link>
        <a className="text-primary underline" href={getCase("bms", language).website.href}>
          {en ? "Visit the BMS website" : "Visiter le site de BMS"}
        </a>
      </article>
      <article id="cafe" className="scroll-mt-32 card-elevated rounded-[28px] border bg-card p-6">
        <h3 className="font-heading text-2xl">Café de Papà</h3>
        <p className="my-4">
          {en
            ? "A WooCommerce shop with a product catalogue and pickup information."
            : "Une boutique WooCommerce avec un catalogue de produits et des informations de retrait."}
        </p>
        <Link prefetch={full ? undefined : false} href={casePath("cafe", language)} className="mb-2 block text-primary underline">
          {en ? "Read the Café de Papà case study" : "Lire le cas Café de Papà"}
        </Link>
        <a className="text-primary underline" href={getCase("cafe", language).website.href}>
          {en ? "Visit the shop" : "Visiter la boutique"}
        </a>
      </article>
      {!en && (
        <article id="charlotte" className="scroll-mt-32 card-elevated rounded-[28px] border bg-card p-6">
          <h3 className="font-heading text-2xl">{charlotteCase.name}</h3>
          <p className="my-4">{charlotteCase.description}</p>
          <Link prefetch={false} href={charlotteCasePath} className="mb-2 block text-primary underline">
            Lire le cas Charlotte Fleury
          </Link>
          <a className="text-primary underline" href={charlotteCase.website.href}>{charlotteCase.website.label}</a>
        </article>
      )}
      {full && (
        <article className="card-elevated rounded-[28px] border bg-card p-6">
          <h3 className="font-heading text-2xl">MB Fret Services</h3>
          <p className="my-4">
            {en
              ? "A freight forwarder’s website presenting shipping services between France, Congo and Angola."
              : "Une vitrine de transitaire présentant les services de fret entre la France, le Congo et l’Angola."}
          </p>
          <p className="text-sm text-muted-foreground">
            {en
              ? "The external website is currently unavailable for review."
              : "Le site externe est actuellement indisponible à la consultation."}
          </p>
        </article>
      )}
    </div>
  );
}

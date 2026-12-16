import { ProjectCards } from "@/components/site/project-cards";

export const metadata = {
  title: "Réalisations",
  description: "Études de cas et réalisations Smarter Logic Web : site vitrine pour BMS Ventousage et boutique WooCommerce pour Café de Papà.",
  alternates: {
    canonical: "/projets",
    languages: { "fr-FR": "/projets", "en-US": "/en/projects" },
  },
};

export default function Page() {
  return (
    <section id="cases" className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="mb-7 font-heading text-4xl font-bold">Réalisations</h1>
      <ProjectCards full en={false} />
    </section>
  );
}

import { ProjectCards } from "@/components/site/project-cards";

export const metadata = {
  title: "Projects",
  description: "BMS Ventousage et MB Fret Services, Café de Papà.",
  alternates: { canonical: "/en/projects" },
};

export default function Page() {
  return (
    <section id="cases" className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="mb-7 font-heading text-4xl font-bold">Projects</h1>
      <ProjectCards full en={true} />
    </section>
  );
}

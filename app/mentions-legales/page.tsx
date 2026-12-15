import Link from "next/link";

export const metadata = { title: "Mentions légales" };
export default function Page() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-heading text-4xl font-bold">Mentions légales</h1>
      <p className="mt-5">
        Siège social : 32 rue de Paris, 92100 Boulogne-Billancourt. SIREN : 994 493 757.
      </p>
      <p className="my-5">
        Cette copie privée est destinée à la recette. Les informations sur l’éditeur, la publication
        et l’hébergeur doivent être vérifiées avant ouverture au public.
      </p>
      <Link className="underline" href="/contact">
        Contact
      </Link>
    </section>
  );
}

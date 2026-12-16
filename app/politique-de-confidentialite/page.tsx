import Link from "next/link";

export const metadata = { title: "Confidentialité de la recette" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Confidentialité de la recette</h1><p className="my-5">Le lien de contact ouvre WhatsApp. Aucun message n’est envoyé depuis ce site.</p><Link className="underline" href="/contact">Contact</Link></section>;
}

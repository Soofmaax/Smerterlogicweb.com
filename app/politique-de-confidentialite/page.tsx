import Link from "next/link";

export const metadata = { title: "Confidentialité de la recette" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Confidentialité de la recette</h1><p className="my-5">Utilisez des données fictives. La recette vérifie les champs et écarte la demande. Elle n’envoie pas d’e-mail et ne sauvegarde pas votre saisie dans le navigateur. Les liens directs e-mail et WhatsApp ouvrent des services distincts.</p><Link className="underline" href="/contact">Contact</Link></section>;
}

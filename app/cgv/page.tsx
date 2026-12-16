import Link from "next/link";

export const metadata = { title: "Conditions générales de vente" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Conditions générales de vente</h1><p className="my-5">Ce site ne permet ni commande ni paiement.</p><Link className="underline" href="/contact">Contact</Link></section>;
}

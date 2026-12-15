import Link from "next/link";

export const metadata = { title: "Contact" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Contact</h1><p className="my-5">Cette page ne confirme pas une réception. Le formulaire de recette indique le résultat directement après la soumission.</p><Link className="underline" href="/contact">Contact</Link></section>;
}

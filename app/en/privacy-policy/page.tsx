import Link from "next/link";

export const metadata = { title: "Privacy in this preview" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Privacy in this preview</h1><p className="my-5">The contact link opens WhatsApp. No message is sent from this website.</p><Link className="underline" href="/en/contact">Contact</Link></section>;
}

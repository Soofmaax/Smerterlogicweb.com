import Link from "next/link";

export const metadata = { title: "Contact" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Contact</h1><p className="my-5">This page does not confirm delivery. The preview form shows its result directly after submission.</p><Link className="underline" href="/en/contact">Contact</Link></section>;
}

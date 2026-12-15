import Link from "next/link";

export const metadata = { title: "Terms of sale" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Terms of sale</h1><p className="my-5">This private preview accepts no orders or payments. Commercial terms require approval before publication.</p><Link className="underline" href="/en/contact">Contact</Link></section>;
}

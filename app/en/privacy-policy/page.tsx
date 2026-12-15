import Link from "next/link";

export const metadata = { title: "Privacy in this preview" };
export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Privacy in this preview</h1><p className="my-5">Use fictional details. The preview checks form fields and discards the submission. It sends no email and does not save your draft in your browser. Direct email and WhatsApp links open separate services.</p><Link className="underline" href="/en/contact">Contact</Link></section>;
}

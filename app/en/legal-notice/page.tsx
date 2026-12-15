import Link from "next/link";

export const metadata = { title: "Legal notice" };
export default function Page() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-heading text-4xl font-bold">Legal notice</h1>
      <p className="mt-5">
        Registered office : 32 rue de Paris, 92100 Boulogne-Billancourt. SIREN : 994 493 757.
      </p>
      <p className="my-5">
        This private preview is for review. Publisher and hosting details must be verified before
        public release.
      </p>
      <Link className="underline" href="/en/contact">
        Contact
      </Link>
    </section>
  );
}

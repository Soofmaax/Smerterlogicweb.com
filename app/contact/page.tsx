
export const metadata = {
  title: "Contact",
  description: "Décrivez votre projet, même si vous n’avez pas encore de site.",
  alternates: { canonical: "/contact", languages: { fr: "/contact", en: "/en/contact" } },
};

export default function Page() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <div className="card-elevated rounded-[28px] border bg-card p-5 md:p-9">
        <h1 className="font-heading text-4xl font-bold">Contact</h1>
        <p className="my-4">Décrivez votre projet, même si vous n’avez pas encore de site.</p>
        <a className="underline" href="https://wa.me/33744407973">Parler de votre projet sur WhatsApp</a>
      </div>
    </section>
  );
}

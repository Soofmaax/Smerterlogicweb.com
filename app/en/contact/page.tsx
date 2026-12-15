import { ContactForm } from "@/components/site/contact-form";
import { CONTACT_EMAIL } from "@/config/site";

export const metadata = {
  title: "Contact",
  description: "Tell me about your project, even if you do not have a website yet.",
  alternates: { canonical: "/en/contact" },
};

export default function Page() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <div className="card-elevated rounded-[28px] border bg-card p-5 md:p-9">
        <h1 className="font-heading text-4xl font-bold">Contact</h1>
        <p className="my-4">Tell me about your project, even if you do not have a website yet.</p>
        <div className="flex flex-wrap gap-4">
          <a className="underline" href={"mailto:" + CONTACT_EMAIL}>
            {CONTACT_EMAIL}
          </a>
          <a className="underline" href="https://wa.me/33744407973">
            WhatsApp
          </a>
        </div>
        <ContactForm locale="en" />
      </div>
    </section>
  );
}

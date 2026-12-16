import { PUBLIC_WHATSAPP_URL } from "@/config/whatsapp";
export const metadata = { title: "Legal notice" };
export default function Page() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="font-heading text-4xl font-bold">Legal notice</h1>
      <h2>Publisher</h2>
      <p>SMARTER LOGIC WEB, a French société par actions simplifiée (SAS). Registered office: 32 rue de Paris, 92100 Boulogne-Billancourt, France. SIREN: 994 493 757.</p>
      <p>Publication director: Salwa ES-SAFI, President of SMARTER LOGIC WEB.</p>
      <h2>Hosting provider</h2>
      <p>Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. <a href="tel:+16503198930">+1 (650) 319-8930</a></p>
      <a className="underline" href={PUBLIC_WHATSAPP_URL}>WhatsApp · SMARTER LOGIC WEB</a>
    </section>
  );
}

import { isMeasurementId } from "@/lib/slw-ga4";
import Link from "next/link";

export const metadata = { title: "Confidentialité" };
const showAudienceDetails = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "ga" &&
  isMeasurementId(process.env.NEXT_PUBLIC_GA_ID || "");

export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Confidentialité</h1><p className="my-5">Le lien de contact ouvre WhatsApp. Aucun message n’est envoyé depuis ce site.</p>{showAudienceDetails && <><h2 className="mt-6 font-semibold">Mesure d’audience</h2><p className="my-4">Avec votre accord, Google Analytics mesure les pages consultées et les clics sur les liens WhatsApp ou e-mail. Nous n’envoyons ni les coordonnées ni le contenu de vos messages. Votre choix est mémorisé pendant six mois. Vous pouvez retirer votre accord à tout moment via « Gérer les cookies » en bas de page.</p></>}<Link className="underline" href="/contact">Contact</Link></section>;
}

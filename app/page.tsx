import { ShopHome } from "@/components/site/shop-home";
import { MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX } from "@/config/service-update";
import { absoluteUrl, COMPANY_NAME } from "@/config/site";

const title = "Création et mise à jour de sites pour commerces à Paris";
const description = `Site vitrine ou boutique en ligne sur devis à Paris. Mise à jour ponctuelle d’une page et d’une fiche Google existantes à ${MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX} € HT, sans abonnement.`;

export const metadata = {
  title,
  description,
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
  openGraph: { title, description, url: absoluteUrl("/"), locale: "fr_FR", images: ["/opengraph-image"] },
  twitter: { title, description, card: "summary_large_image", images: ["/opengraph-image"] },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_NAME,
  url: absoluteUrl("/"),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <ShopHome en={false} />
    </>
  );
}

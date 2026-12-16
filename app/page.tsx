import { ShopHome } from "@/components/site/shop-home";

export const metadata = { title: "Création et mise à jour de sites web pour les commerces de proximité", description: "Services, horaires et contact pour les commerces de proximité.", alternates: { canonical: "/", languages: { fr: "/", en: "/en" } } };

export default function Page() {
  return <ShopHome en={false} />;
}

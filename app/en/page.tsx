import { ShopHome } from "@/components/site/shop-home";

export const metadata = { title: "Websites for local shops", description: "Services, opening hours and contact details.", alternates: { canonical: "/en" } };

export default function Page() {
  return <ShopHome en={true} />;
}

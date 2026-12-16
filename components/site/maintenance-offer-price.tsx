import { MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX } from "@/config/service-update";

export function MaintenanceOfferPrice({ en = false }: { en?: boolean }) {
  const price = new Intl.NumberFormat(en ? "en-IE" : "fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(MAINTENANCE_OFFER_PRICE_EUR_EXCL_TAX);

  return (
    <p className="mt-2 text-sm font-medium">
      <strong>{price} {en ? "excl. VAT" : "HT"}</strong>
      {en ? " · One-off service, no subscription" : " · Prestation ponctuelle, sans abonnement"}
    </p>
  );
}

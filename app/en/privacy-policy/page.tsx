import { isMeasurementId } from "@/lib/slw-ga4";
import Link from "next/link";

export const metadata = { title: "Privacy" };
const showAudienceDetails = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "ga" &&
  isMeasurementId(process.env.NEXT_PUBLIC_GA_ID || "");

export default function Page() {
  return <section className="mx-auto max-w-3xl px-5 py-16"><h1 className="font-heading text-4xl font-bold">Privacy</h1><p className="my-5">The contact link opens WhatsApp. No message is sent from this website.</p>{showAudienceDetails && <><h2 className="mt-6 font-semibold">Audience measurement</h2><p className="my-4">With your consent, Google Analytics measures page views and clicks on WhatsApp or email links. We do not send contact details or message content. Your choice is saved for six months. You can withdraw consent at any time using “Manage cookies” at the bottom of the page.</p></>}<Link className="underline" href="/en/contact">Contact</Link></section>;
}

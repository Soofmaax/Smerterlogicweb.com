import { Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { TrackedLink } from "@/components/site/tracked-link";
import { GoogleReviewsBadge } from "@/components/site/google-reviews";
import { Guarantee } from "@/components/site/guarantee";
import { FinalCTA } from "@/components/site/final-cta";
import { Particles } from "@/components/site/particles";
import { SITE_URL, CONTACT_EMAIL, BRAND_DOMAIN } from "@/config/site";

export const metadata = {
  title: `Nonprofit commitment — ${BRAND_DOMAIN}`,
  description:
    "My nonprofit commitment: supporting impact‑driven projects through the web. Mentoring, accessible redesigns, performance optimisation.",
  alternates: {
    canonical: "/en/nonprofit-commitment",
    languages: {
      "en-US": "/en/nonprofit-commitment",
      "fr-FR": "/engagement-associatif",
    },
  },
  openGraph: {
    url: `${SITE_URL}/en/nonprofit-commitment`,
    title: `Nonprofit commitment — ${BRAND_DOMAIN}`,
    description:
      "Supporting impact projects: accessible redesigns, performance & SEO, mentoring.",
  },
};

export default function NonprofitCommitmentPage() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-gradient-animated absolute inset-0 rounded-[28px] opacity-60" />
        <Particles />
      </div>
      <section className="mx-auto w-full max-w-3xl px-6 py-16 md:py-24">
        <div className="rounded-[28px] card-elevated border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Badge variant="secondary" className="px-3 py-1">
              Commitment
            </Badge>
            <Heart className="h-4 w-4 text-secondary" />
          </div>

          <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl">
            Giving meaning to the web through nonprofit action.
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            I support nonprofits and civic initiatives to make their websites clearer, more inclusive and faster.
            The goal: amplify their impact online with simple, accessible and fast interfaces.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[20px] border bg-card p-6">
              <h3 className="font-heading text-xl font-semibold">Accessible redesign</h3>
              <p className="mt-2 text-foreground/80">
                Clear structure, contrast, keyboard navigation, readable content: more inclusive sites for all.
              </p>
            </div>
            <div className="rounded-[20px] border bg-card p-6">
              <h3 className="font-heading text-xl font-semibold">Performance & SEO</h3>
              <p className="mt-2 text-foreground/80">
                Fast pages, better ranking, more visibility for causes that matter.
              </p>
            </div>
          </div>

          <section aria-labelledby="skills-based-donation" className="mt-10">
            <h2 id="skills-based-donation" className="font-heading text-2xl font-semibold">
              Skills-based donations
            </h2>
            <p className="mt-3 text-foreground/80">
              If your association works in the public interest, I can consider donating web services
              in kind, depending on the project and my availability.
            </p>
            <p className="mt-3 text-foreground/80">
              This is separate from paid work. We check the association’s eligibility and agree the
              terms first. If the requirements are met, the association issues the donor business a
              tax receipt.
            </p>
          </section>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild className="rounded-full" size="lg">
              <Link href="/en/association-application">Discuss my nonprofit project</Link>
            </Button>
            <Button asChild size="lg" className="rounded-full">
              <TrackedLink
                href={`mailto:${CONTACT_EMAIL}?subject=Nonprofit%20project`}
                eventName="cta_devis_mailto_engagement"
              >
                Tell me about your project
              </TrackedLink>
            </Button>
            <Link href="/en" className="text-sm text-muted-foreground hover:text-foreground">
              Back to home
            </Link>
          </div>

          <div className="mt-4">
            <GoogleReviewsBadge />
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-3xl px-6">
        <Guarantee />
      </div>

      <FinalCTA language="en" />
    </div>
  );
}
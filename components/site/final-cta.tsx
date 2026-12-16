import * as React from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Phone } from "lucide-react";
import Link from "next/link";
import { BookingButton } from "@/components/site/booking-modal";

export function FinalCTA({ language = "fr" }: { language?: "fr" | "en" }) {
  const english = language === "en";
  return (
    <section className="relative mx-auto w-full max-w-5xl px-6 py-14">
      <div className="overflow-hidden rounded-[28px] border bg-gradient-to-br from-primary/10 via-transparent to-primary/5 p-8 text-center card-elevated">
        <h2 className="font-heading text-3xl font-semibold md:text-4xl">
          {english ? "Ready for a website that fits your business?" : "Un site à la hauteur de votre activité ?"}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-foreground/80">
          {english ? "Tell us about your project. We’ll review your needs and prepare a quote, with no obligation." : "Parlons de votre projet, sans engagement. Audit gratuit de vos besoins et estimation."}
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            variant="default"
            className="rounded-full border border-foreground bg-foreground px-6 py-3 text-base font-semibold text-background hover:bg-foreground/90"
          >
            <Link href={english ? "/en/contact" : "/contact"}>{english ? "Request a quote" : "Demander un devis"}</Link>
          </Button>
          <BookingButton className="px-6" label={english ? "Discuss my project" : "Parler de mon projet"} />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Reassure icon={<Clock className="h-4 w-4" />} text={english ? "No obligation" : "Sans engagement"} />
          <Reassure icon={<CheckCircle2 className="h-4 w-4" />} text={english ? "Clear, itemised quote" : "Devis détaillé et transparent"} />
          <Reassure icon={<Phone className="h-4 w-4" />} text={english ? "Free introductory call" : "Premier échange téléphonique offert"} />
        </div>
      </div>
    </section>
  );
}

function Reassure({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-full border bg-card/60 px-4 py-2 text-sm backdrop-blur">
      <span className="text-primary">{icon}</span>
      <span>{text}</span>
    </div>
  );
}
"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  CONSENT_EVENT, createAudienceTracker, getAudienceChoice, isContainerId,
  saveAudienceChoice,
} from "@/lib/audience";

const id = process.env.NEXT_PUBLIC_GTM_ID || "";
export const audienceEnabled = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "gtm" &&
  isContainerId(id);

function ActiveMeasurement({ english }: { english: boolean }) {
  const [visible, setVisible] = useState(false);
  const tracker = useRef<ReturnType<typeof createAudienceTracker> | null>(null);
  const pathname = usePathname();
  const labels = english ? {
    title: "Audience measurement", message: "We only load Google Analytics with your permission. You can change your choice in the footer.",
    accept: "Accept", refuse: "Decline", policy: "Privacy policy", path: "/en/privacy-policy",
  } : {
    title: "Mesure d’audience", message: "Google Analytics n’est chargé qu’avec votre accord. Vous pouvez changer votre choix en bas de page.",
    accept: "Accepter", refuse: "Refuser", policy: "Politique de confidentialité", path: "/politique-de-confidentialite",
  };

  useEffect(() => {
    if (location.hostname !== "www.smarterlogicweb.com" && id !== "GTM-LOCALTEST") return;
    tracker.current ??= createAudienceTracker(id);
    function onChoiceRequest() { setVisible(true); }
    function onClick(event: MouseEvent) {
      if (event.type === "auxclick" && event.button !== 1) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (anchor instanceof HTMLAnchorElement)
        tracker.current?.contact(anchor.href, location.href);
    }
    const choice = getAudienceChoice();
    tracker.current.setAllowed(choice === true);
    setVisible(choice === null);
    window.addEventListener(CONSENT_EVENT, onChoiceRequest);
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onChoiceRequest);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);
  useEffect(() => { tracker.current?.page(location.href); }, [pathname]);

  function choose(allowed: boolean) {
    const withdrawing = getAudienceChoice() === true && !allowed;
    saveAudienceChoice(allowed);
    tracker.current?.setAllowed(allowed);
    if (allowed) tracker.current?.page(location.href);
    setVisible(false);
    // A new document guarantees that previously loaded vendor code is gone.
    if (withdrawing) location.reload();
  }
  if (!visible) return null;
  const button = "rounded border border-current px-4 py-2 font-semibold hover:bg-accent focus-visible:outline focus-visible:outline-2";
  return (
    <section aria-label={labels.title} className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-3xl p-4">
      <div className="rounded-xl border bg-card p-4 shadow-xl">
        <h2 className="font-semibold">{labels.title}</h2>
        <p className="my-2 text-sm">{labels.message} <Link href={labels.path} className="underline">{labels.policy}</Link></p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className={button} onClick={() => choose(false)}>{labels.refuse}</button>
          <button type="button" className={button} onClick={() => choose(true)}>{labels.accept}</button>
        </div>
      </div>
    </section>
  );
}

export function AudienceMeasurement({ english }: { english: boolean }) {
  return audienceEnabled ? <ActiveMeasurement english={english} /> : null;
}

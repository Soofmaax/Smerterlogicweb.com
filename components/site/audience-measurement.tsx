"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { siteLanguage } from "@/lib/site-language";
import Link from "next/link";
import {
  CONSENT_EVENT, CONSENT_TRIGGER_ID, createAudienceTracker, getAudienceChoice, isContainerId,
  saveAudienceChoice,
} from "@/lib/audience";

const id = process.env.NEXT_PUBLIC_GTM_ID || "";
export const audienceEnabled = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER === "gtm" &&
  isContainerId(id);

function ActiveMeasurement() {
  const [visible, setVisible] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const tracker = useRef<ReturnType<typeof createAudienceTracker> | null>(null);
  const pathname = usePathname();
  const labels = siteLanguage(pathname) === "en" ? {
    title: "Audience measurement", message: "We only load Google Analytics with your permission. You can change your choice in the footer.",
    accept: "Accept", refuse: "Decline", policy: "Privacy policy", path: "/en/privacy-policy",
  } : {
    title: "Mesure d’audience", message: "Google Analytics n’est chargé qu’avec votre accord. Vous pouvez changer votre choix en bas de page.",
    accept: "Accepter", refuse: "Refuser", policy: "Politique de confidentialité", path: "/politique-de-confidentialite",
  };

  useEffect(() => {
    if (location.hostname !== "www.smarterlogicweb.com" && id !== "GTM-LOCALTEST") return;
    tracker.current ??= createAudienceTracker(id);
    // Withdrawal reloads the page. Consume the one-time focus marker on this history entry.
    if (history.state?.restoreAudienceFocus) {
      const { restoreAudienceFocus, ...state } = history.state;
      history.replaceState(state, "");
      document.getElementById(CONSENT_TRIGGER_ID)?.focus();
    }
    function onChoiceRequest(event: Event) {
      opener.current = event.target instanceof HTMLElement ? event.target : null;
      setVisible(true);
      panel.current?.focus();
    }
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

  useEffect(() => {
    if (visible && opener.current) panel.current?.focus();
  }, [visible]);

  function choose(allowed: boolean) {
    const withdrawing = getAudienceChoice() === true && !allowed;
    saveAudienceChoice(allowed);
    tracker.current?.setAllowed(allowed);
    if (allowed) tracker.current?.page(location.href);
    setVisible(false);
    // A new document guarantees that previously loaded vendor code is gone.
    const trigger = opener.current;
    opener.current = null;
    if (trigger?.isConnected) trigger.focus();
    if (withdrawing) {
      if (trigger?.id === CONSENT_TRIGGER_ID && trigger.isConnected) {
        history.replaceState({ ...history.state, restoreAudienceFocus: true }, "");
      }
      location.reload();
    }
  }
  if (!visible) return null;
  const button = "rounded border border-current px-4 py-2 font-semibold hover:bg-accent focus-visible:outline focus-visible:outline-2";
  return (
    <section ref={panel} tabIndex={-1} aria-label={labels.title} className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-3xl p-4">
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

export function AudienceMeasurement() {
  return audienceEnabled ? <ActiveMeasurement /> : null;
}

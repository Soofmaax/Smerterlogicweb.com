const SCRIPT_ID = "slw-gtm";
export const CONSENT_TRIGGER_ID = "audience-preferences-trigger";
export const CONSENT_EVENT = "cookie-consent:open";
export const CONSENT_COOKIE = "slw_audience_v1";

type GoogleWindow = Window & {
  dataLayer?: (IArguments | Record<string, unknown>)[];
};

const googleWindow = () => window as GoogleWindow;
const canonicalHost = "www.smarterlogicweb.com";
const gaId = process.env.NEXT_PUBLIC_GA_ID || "";
const analyticsDisabled = (value: boolean) => {
  if (/^G-[A-Z0-9]+$/.test(gaId)) Reflect.set(window, "ga-disable-" + gaId, value);
};


export function isContainerId(value: string) {
  return /^GTM-[A-Z0-9]+$/.test(value);
}

export function getAudienceChoice() {
  const match = document.cookie.match(/(?:^|; )slw_audience_v1=(yes|no)(?:;|$)/);
  return match?.[1] === "yes" ? true : match?.[1] === "no" ? false : null;
}

export function saveAudienceChoice(allowed: boolean) {
  document.cookie = CONSENT_COOKIE + "=" + (allowed ? "yes" : "no") +
    "; Max-Age=15552000; Path=/; SameSite=Lax" +
    (location.protocol === "https:" ? "; Secure" : "");
}

export function analyticsLocation(value: string) {
  const url = new URL(value);
  return url.origin + url.pathname;
}

function safeReferrer() {
  if (!document.referrer) return "";
  try {
    const url = new URL(document.referrer);
    return /^(https?):$/.test(url.protocol) ? url.origin : "";
  } catch {
    return "";
  }
}

export function contactMethod(href: string) {
  try {
    const url = new URL(href);
    if (url.protocol === "mailto:") return "email";
    if (url.protocol === "https:" &&
      ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname))
      return "whatsapp";
  } catch {}
  return null;
}

export function createAudienceTracker(id: string) {
  let allowed = false;
  let loaded = false;
  let lastLocation = "";

  function setAllowed(next: boolean) {
    const host = location.hostname;
    const isAllowedHost = host === canonicalHost ||
      (id === "GTM-LOCALTEST" && (host === "127.0.0.1" || host === "localhost" || host === ""));
    allowed = next && isContainerId(id) && isAllowedHost && getAudienceChoice() === true;
    analyticsDisabled(!allowed);
    if (!isContainerId(id)) return;
    if (!allowed) {
      lastLocation = "";
      if (loaded) {
        const domains = ["", "; Domain=" + location.hostname,
          "; Domain=smarterlogicweb.com"];
        for (const cookie of document.cookie.split(";")) {
          const key = cookie.trim().split("=")[0];
          if (key === "_ga" || key.startsWith("_ga_")) {
            for (const domain of domains)
              document.cookie = key + "=; Max-Age=0; Path=/" + domain;
          }
        }
      }
      return;
    }
    if (loaded) return;
    const w = googleWindow();
    w.dataLayer ??= [];
    function queueConsent(..._args: unknown[]) { w.dataLayer!.push(arguments); }
    queueConsent("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    queueConsent("set", {
      send_page_view: false, page_location: analyticsLocation(location.href),
      page_referrer: safeReferrer(), allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    w.dataLayer.push({
      event: "slw_analytics_init", slw_disabled: false,
      slw_page_location: analyticsLocation(location.href), slw_page_referrer: safeReferrer(),
    });
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + id;
    document.head.append(script);
    loaded = true;
  }

  function send(name: "page_view" | "contact_click", pageLocation: string, extras = {}) {
    if (!allowed || getAudienceChoice() !== true) return;
    googleWindow().dataLayer?.push({
      event: "slw_" + name, slw_page_location: pageLocation,
      slw_page_referrer: safeReferrer(), ...extras,
    });
  }

  return {
    setAllowed,
    page(value: string) {
      if (!allowed || getAudienceChoice() !== true) return;
      const clean = analyticsLocation(value);
      if (lastLocation === clean) return;
      lastLocation = clean;
      send("page_view", clean);
    },
    contact(href: string, page: string) {
      const method = contactMethod(href);
      if (method) send("contact_click", analyticsLocation(page), { slw_contact_method: method });
    },
  };
}

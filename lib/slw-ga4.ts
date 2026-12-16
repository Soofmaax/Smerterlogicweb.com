const SCRIPT_ID = "slw-ga4";
export const CONSENT_EVENT = "cookie-consent:open";
export const CONSENT_COOKIE = "slw_audience_v1";

type GoogleWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
};

const googleWindow = () => window as GoogleWindow;
const setDisabled = (id: string, value: boolean) =>
  Reflect.set(window, "ga-disable-" + id, value);

export function isMeasurementId(value: string) {
  return /^G-[A-Z0-9]+$/.test(value);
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
    allowed = next && isMeasurementId(id);
    if (!isMeasurementId(id)) return;
    setDisabled(id, !allowed);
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
    w.dataLayer = [];
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    w.gtag("js", new Date());
    w.gtag("config", id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: analyticsLocation(location.href),
      page_referrer: safeReferrer(),
    });
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(script);
    loaded = true;
  }

  function send(name: "page_view" | "contact_click", pageLocation: string, extras = {}) {
    if (!allowed || getAudienceChoice() !== true) return;
    googleWindow().gtag?.("event", name, {
      send_to: id, page_location: pageLocation, page_referrer: safeReferrer(), ...extras,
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
      if (method) send("contact_click", analyticsLocation(page), { contact_method: method });
    },
  };
}

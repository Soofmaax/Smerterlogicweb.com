"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/site/carousel";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";
import { CheckCircle2, ExternalLink } from "lucide-react";

type Review = {
  author: string;
  avatar?: string;
  rating: number;
  text: string;
  date?: string;
  relative?: string;
};

type Payload = {
  rating: number;
  total: number;
  reviews: Review[];
  placeId: string;
  mapsUrl: string;
};

const FALLBACK_REVIEWS: Review[] = [];

function useGoogleReviews() {
  const [data, setData] = React.useState<Payload | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const LS_KEY = "google_reviews_cache";
    const now = Date.now();
    try {
      const cached = localStorage.getItem(LS_KEY);
      if (cached) {
        const obj = JSON.parse(cached) as { ts: number; payload: Payload };
        if (obj && now - obj.ts < 24 * 60 * 60 * 1000) {
          setData(obj.payload);
          return;
        }
      }
    } catch {}

    let aborted = false;
    fetch("/api/google-reviews")
      .then(async (r) => {
        if (!r.ok) throw new Error(await r.text());
        return r.json();
      })
      .then((payload: Payload) => {
        if (aborted) return;
        setData(payload);
        try {
          localStorage.setItem("google_reviews_cache", JSON.stringify({ ts: now, payload }));
        } catch {}
      })
      .catch((e) => {
        if (aborted) return;
        setError(e?.message || "error");
        // Fallback neutre : aucun avis affiché si l'API n'est pas disponible
        const payload: Payload = {
          rating: 0,
          total: 0,
          reviews: [],
          placeId: "",
          mapsUrl: "#",
        };
        setData(payload);
      });

    return () => {
      aborted = true;
    };
  }, []);

  return { data, error };
}

function Stars({ rating }: { rating: number }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span className="stars inline-block align-middle" aria-label={`${rating.toFixed(1)} sur 5`}>
      <span className="stars-base">★★★★★</span>
      <span className="stars-top" style={{ ["--w" as any]: `${pct}%` }}>★★★★★</span>
    </span>
  );
}

function ReviewCard({ r }: { r: Review }) {
  const [expanded, setExpanded] = React.useState(false);
  const text = r.text || "";
  const preview = text.length > 150 ? text.slice(0, 150) + "…" : text;

  return (
    <Reveal className="reveal-fade-up">
      <article className="card-elevated mx-auto max-w-md rounded-[20px] border bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-accent">
            {r.avatar ? (
              <Image src={r.avatar} alt={r.author} fill sizes="40px" style={{ objectFit: "cover" }} />
            ) : (
              <div className="grid h-full w-full place-items-center text-sm font-semibold text-foreground/80">
                {(r.author || "?").charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{r.author}</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Stars rating={r.rating} />
              {r.relative ? <span className="truncate">{r.relative}</span> : null}
            </div>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-foreground ring-1 ring-border">
            <span className="inline-block h-2 w-2 rounded-full bg-foreground/80" />
            Avis vérifié Google
          </span>
        </div>

        <p className="mt-3 text-sm text-foreground/80">
          {expanded ? text : preview}{" "}
          {text.length > 150 && (
            <button className="link-underline text-primary" onClick={() => setExpanded((v) => !v)}>
              {expanded ? "Lire moins" : "Lire plus"}
            </button>
          )}
        </p>
      </article>
    </Reveal>
  );
}

export function GoogleReviews({ max = 6, title = "Ce Que Disent Mes Clients" }: { max?: number; title?: string }) {
  const { data } = useGoogleReviews();
  const items = (data?.reviews || []).slice(0, Math.max(3, Math.min(6, max)));
  const slides = items.map((r, i) => <ReviewCard key={i} r={r} />);

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <div className="text-center">
        <h2 className="font-heading text-3xl font-semibold md:text-4xl">{title}</h2>
        <p className="mt-2 text-foreground/70">
          {data?.total ? `${data.rating?.toFixed(1)}/5 sur ${data.total} avis clients` : "Avis récents de mes clients"}
        </p>
      </div>

      <Carousel
        items={slides}
        className="mt-6"
        ariaLabel="Avis clients"
      />

      <div className="mt-4 text-center">
        <Link
          href={data?.mapsUrl || "#"}
          target="_blank"
          rel="noreferrer"
          className={cn("link-underline inline-flex items-center gap-2 text-sm text-foreground", !data?.mapsUrl && "pointer-events-none opacity-60")}
        >
          Voir tous les avis sur Google <ExternalLink className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

export function GoogleReviewsBadge({
  className,
  english = false,
}: {
  className?: string;
  english?: boolean;
}) {
  const { data } = useGoogleReviews();
  if (
    !data ||
    !(data.rating > 0 && data.rating <= 5 && data.total > 0) ||
    !data.placeId ||
    !data.mapsUrl?.startsWith("https://")
  ) return null;

  return (
    <Link
      href={data.mapsUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={english ? "Read Google reviews" : "Voir les avis Google"}
      className={cn("inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs text-foreground transition hover:bg-accent", className)}
    >
      <span className="inline-flex items-center gap-1">
        <Stars rating={data.rating || 0} />
        <span className="font-semibold">{data.rating?.toFixed(1)}</span>
      </span>
      <span className="text-muted-foreground">({data.total} {english ? "reviews" : "avis"})</span>
      <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
    </Link>
  );
}
/** Do not request below-the-fold reviews until the footer approaches the viewport. */
export function DeferredGoogleReviewsBadge({ english = false }: { english?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const marker = ref.current;
    if (!marker) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      setReady(true);
    }, { rootMargin: "0px 0px 120px 0px" });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {ready && <GoogleReviewsBadge className="mt-4" english={english} />}
    </div>
  );
}

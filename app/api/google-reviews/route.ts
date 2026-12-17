// cspell:disable-file
import { businessProfileUrl, businessPlaceId, validSummary } from "@/lib/google-review-summary";
import { NextResponse } from "next/server";
import { getClientIpFromHeaders } from "@/lib/security";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type GooglePlaceReview = {
  author_name: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description?: string;
  text?: string;
  time?: number; // unix seconds
};

export async function GET(req: Request) {
  const ip = getClientIpFromHeaders(req);
  const rl = checkRateLimit(`googlerev:${ip}`, 60, 10 * 60 * 1000); // 60 req / 10 min per IP
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited" },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((rl.resetAt - Date.now()) / 1000)),
          "X-RateLimit-Limit": String(rl.limit),
          "X-RateLimit-Remaining": String(rl.remaining),
          "X-RateLimit-Reset": String(Math.round(rl.resetAt / 1000)),
        },
      }
    );
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || placeId !== businessPlaceId) {
    return NextResponse.json(null);
  }

  const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  url.searchParams.set("place_id", placeId);
  url.searchParams.set("fields", "place_id,rating,user_ratings_total,reviews");
  url.searchParams.set("key", apiKey);

  try {
    const res = await fetch(url.toString(), {
      // Avoid caching here; client will cache in localStorage
      next: { revalidate: 0 },
    });
    if (!res.ok) {
      return NextResponse.json({ error: "places_unavailable" }, { status: 502 });
    }
    const data = await res.json();
    if (data.status !== "OK") {
      return NextResponse.json({ error: "places_unavailable" }, { status: 502 });
    }
    const result = data.result;
    if (result?.place_id !== placeId || !validSummary(result.rating, result.user_ratings_total)) {
      return NextResponse.json(null);
    }
    const { rating, user_ratings_total: total } = result;
    const reviews: GooglePlaceReview[] = Array.isArray(result.reviews) ? result.reviews : [];

    // Map to a compact shape and sort by rating desc then time desc
    const mapped = reviews
      .filter(r => r && typeof r.author_name === "string" && validSummary(r.rating, 1))
      .map((r) => ({
        author: r.author_name,
        avatar: r.profile_photo_url,
        rating: r.rating,
        text: r.text || "",
        date: r.time ? new Date(r.time * 1000).toISOString() : undefined,
        relative: r.relative_time_description,
      }))
      .sort((a, b) => {
        if ((b.rating ?? 0) !== (a.rating ?? 0)) return (b.rating ?? 0) - (a.rating ?? 0);
        const ta = a.date ? Date.parse(a.date) : 0;
        const tb = b.date ? Date.parse(b.date) : 0;
        return tb - ta;
      });

    return NextResponse.json(
      {
        rating,
        total,
        reviews: mapped,
        placeId,
        mapsUrl: businessProfileUrl,
      },
      {
        headers: {
          "X-RateLimit-Limit": String(rl.limit),
          "X-RateLimit-Remaining": String(Math.max(0, rl.remaining - 1)),
          "X-RateLimit-Reset": String(Math.round(rl.resetAt / 1000)),
        },
      }
    );
  } catch {
    return NextResponse.json({ error: "places_unavailable" }, { status: 500 });
  }
}
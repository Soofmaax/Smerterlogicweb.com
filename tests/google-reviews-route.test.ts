// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/google-reviews/route";
import { businessPlaceId } from "@/lib/google-review-summary";

const upstream = vi.fn();
const request = () => GET(new Request("https://example.test/api/google-reviews"));
const result = { place_id: businessPlaceId, rating: 4.5, user_ratings_total: 2, reviews: [] };
beforeEach(() => {
  vi.stubGlobal("fetch", upstream);
  vi.stubEnv("GOOGLE_PLACES_API_KEY", "test-only");
  vi.stubEnv("GOOGLE_PLACE_ID", businessPlaceId);
});
afterEach(() => { upstream.mockReset(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

it.each(["GOOGLE_PLACES_API_KEY", "GOOGLE_PLACE_ID"])("hides missing %s without contacting Places", async name => {
  vi.stubEnv(name, "");
  expect(await (await request()).json()).toBeNull();
  expect(upstream).not.toHaveBeenCalled();
});

it("ignores a different configured listing", async () => {
  vi.stubEnv("GOOGLE_PLACE_ID", "different-place");
  expect(await (await request()).json()).toBeNull();
  expect(upstream).not.toHaveBeenCalled();
});

it.each([{}, { ...result, place_id: "other" }, { ...result, rating: 0 },
  { ...result, rating: 6 }, { ...result, user_ratings_total: 0 }])("hides incomplete or unrelated results", async data => {
  upstream.mockResolvedValue(Response.json({ status: "OK", result: data }));
  expect(await (await request()).json()).toBeNull();
});

it.each([Response.json({ status: "REQUEST_DENIED", result }), new Response("private diagnostic", { status: 500 })])("hides upstream errors", async response => {
  upstream.mockResolvedValue(response);
  const res = await request();
  expect(res.status).toBe(502);
  expect(await res.json()).toEqual({ error: "places_unavailable" });
});

it("returns the verified listing's aggregate even without text reviews", async () => {
  upstream.mockResolvedValue(Response.json({ status: "OK", result }));
  expect(await (await request()).json()).toMatchObject({ placeId: businessPlaceId, rating: 4.5, total: 2, reviews: [] });
});

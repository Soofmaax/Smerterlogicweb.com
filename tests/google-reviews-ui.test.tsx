import { usePathname } from "next/navigation";
import userEvent from "@testing-library/user-event";
import { act, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { GoogleReviews, GoogleReviewsBadge } from "@/components/site/google-reviews";
import { businessProfileUrl, businessPlaceId } from "@/lib/google-review-summary";

vi.mock("next/navigation", () => ({ usePathname: vi.fn(() => "/en/about") }));
const summary = {
  placeId: businessPlaceId, mapsUrl: businessProfileUrl,
  rating: 4.5, total: 2, reviews: [],
};
afterEach(() => { vi.unstubAllGlobals(); localStorage.clear(); });

it.each([null, { ...summary, total: 0 }, { ...summary, mapsUrl: "#" }])("hides unusable results in both views", async payload => {
  localStorage.setItem("google_reviews_cache", JSON.stringify({ ts: Date.now(), payload: summary }));
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(payload)));
  await act(async () => { render(<><GoogleReviewsBadge /><GoogleReviews /></>); });
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.queryByRole("heading")).toBeNull();
});

it("labels the verified aggregate in English without inventing individual reviews", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(summary)));
  await act(async () => { render(<><GoogleReviewsBadge /><GoogleReviews /></>); });
  expect(screen.getByRole("link", { name: "View Google Business Profile — 4.5/5 (2)" })).toHaveAttribute("href", summary.mapsUrl);
  expect(screen.queryByRole("heading")).toBeNull();
});

it.each([["/contact", "Voir la fiche Google"], ["/en/contact", "View Google Business Profile"]])(
  "makes the footer profile keyboard-accessible without Places on %s", async (path, label) => {
    vi.mocked(usePathname).mockReturnValue(path);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await act(async () => { render(<GoogleReviewsBadge showProfileLink />); });
    const link = screen.getByRole("link", { name: label });
    const url = new URL(link.getAttribute("href")!);
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/search/");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      api: "1", query: "Smarter Logic Web, Boulogne-Billancourt", query_place_id: "ChIJbxzNUeZ75kcR1z8nImcG3W0",
    });
    await userEvent.tab();
    expect(link).toHaveFocus();
    expect(link.textContent).toBe(label);
  },
);

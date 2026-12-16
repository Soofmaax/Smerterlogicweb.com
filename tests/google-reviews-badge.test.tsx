import type { ComponentProps } from "react";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/site/footer";
import { GoogleReviewsBadge } from "@/components/site/google-reviews";

vi.mock("next/link", () => ({
  default: (props: ComponentProps<"a">) => <a {...props} />,
}));
vi.mock("next/navigation", () => ({ usePathname: () => "/en" }));
const fallback = { rating: 0, total: 0, placeId: "", mapsUrl: "#", reviews: [] };
const real = {
  rating: 4.8, total: 12, placeId: "place-fixture",
  mapsUrl: "https://www.google.com/maps?cid=123",
  reviews: [],
};
const observe = vi.fn();
const disconnect = vi.fn();
let onIntersection: IntersectionObserverCallback;

function intersection(isIntersecting: boolean) {
  act(() => onIntersection([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver));
}

describe("Google review badges", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: IntersectionObserverCallback) { onIntersection = callback; }
      observe = observe;
      disconnect = disconnect;
    });
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("does not observe or fetch from an unconfigured footer", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<Footer reviewsConfigured={false} />);
    expect(observe).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("link", { name: "Read Google reviews" })).toBeNull();
  });

  it("waits for a configured footer to approach view and renders a keyboard-focusable localized link", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(real) });
    vi.stubGlobal("fetch", fetchMock);
    render(<Footer reviewsConfigured />);
    expect(observe).toHaveBeenCalledOnce();
    intersection(false);
    expect(fetchMock).not.toHaveBeenCalled();
    intersection(true);
    expect(disconnect).toHaveBeenCalled();
    const badge = await screen.findByRole("link", { name: "Read Google reviews" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/api/google-reviews");
    expect(badge).toHaveAttribute("href", real.mapsUrl);
    expect(badge).toHaveTextContent("12 reviews");
    badge.focus();
    expect(badge).toHaveFocus();
  });

  it("never renders the placeholder score or broken link", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(fallback) });
    vi.stubGlobal("fetch", fetchMock);
    render(<GoogleReviewsBadge />);
    await waitFor(() => expect(localStorage.getItem("google_reviews_cache")).not.toBeNull());
    expect(screen.queryByRole("link", { name: "Voir les avis Google" })).toBeNull();
    expect(screen.queryByText("0.0")).toBeNull();
  });
});

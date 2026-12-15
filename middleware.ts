import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Keep only manifest redirect if a legacy path is requested
  if (pathname === "/site.webmanifest") {
    const url = req.nextUrl.clone();
    url.pathname = "/manifest.webmanifest";
    const res = NextResponse.redirect(url, 308);
    res.headers.set("Cache-Control", "no-store, must-revalidate");
    return res;
  }

  const headers = new Headers(req.headers);
  headers.set("x-pathname", pathname);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/site.webmanifest", "/en/:path*"],
};
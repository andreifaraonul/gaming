import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const RESERVED = new Set([
  "api",
  "login",
  "register",
  "settings",
  "blog",
  "admin",
  "profile",
  "_next",
  "favicon.ico",
]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/_next") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length !== 1) {
    return NextResponse.next();
  }

  const raw = segments[0];
  const isHandle = raw.startsWith("@");
  const username = isHandle ? raw.slice(1) : raw;
  if (!username || RESERVED.has(raw) || RESERVED.has(username)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/profile/${username}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/:path*"],
};

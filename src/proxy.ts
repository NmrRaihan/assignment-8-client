import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Runs before a private page is sent. It only checks that the login cookie
// exists, so it works on the edge without touching the database.
export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
    matcher: [
    "/create-event",
    "/manage-events",
    "/joined-events",
    "/update-event/:path*",
    "/profile/:path*",
  ],
};
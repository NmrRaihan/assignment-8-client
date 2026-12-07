import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth";

// Runs on the server before a private page is sent. The check reads the login
// cookie, so reloading a private page keeps you logged in.
export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session?.user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/create-event", "/manage-events", "/joined-events", "/profile/:path*"],
};
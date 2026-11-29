import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { apiAuthPrefix, authRoutes, publicRoutes } from "./routes";

export async function proxy(request: NextRequest) {
  const { nextUrl } = request;

  // Better Auth's own endpoints must never be redirected.
  if (nextUrl.pathname.startsWith(apiAuthPrefix)) return NextResponse.next();

  // The proxy runs on the Node.js runtime, so the session can be fully validated
  // here instead of only checking that a session cookie exists.
  const session = await auth.api.getSession({ headers: request.headers });
  const isLoggedIn = !!session;

  if (authRoutes.includes(nextUrl.pathname)) {
    // Signed-in users have no reason to see the sign-in or sign-up pages.
    if (isLoggedIn)
      return NextResponse.redirect(new URL("/dashboard", nextUrl));
    return NextResponse.next();
  }

  if (!isLoggedIn && !publicRoutes.includes(nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/sign-in", nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  // Static files, Next.js internals and /.well-known/* skip the proxy, so
  // discovery files that don't exist return a real 404 instead of a redirect.
  matcher: [
    "/((?!.+\\.[\\w]+$|_next|\\.well-known).*)",
    "/",
    "/(api|trpc)(.*)",
  ],
};

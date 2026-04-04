import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const hasAuthCookie = request.cookies.has("auth_user");

  // Unauthenticated user trying to access protected routes
  if (!hasAuthCookie && pathname !== "/") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Authenticated user trying to access "/" should go to "/home"
  if (hasAuthCookie && pathname === "/") {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};

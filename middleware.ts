import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = ["/dashboard", "/modules", "/progress", "/assessments", "/certificates", "/billing", "/settings", "/admin", "/team"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = Boolean(request.cookies.get("sb-access-token")?.value);

  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};

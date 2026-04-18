import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (code) {
    // Exchange code with Supabase in production implementation.
  }

  return NextResponse.redirect(new URL("/dashboard", request.url));
}

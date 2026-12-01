import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

export async function GET(request) {
  const requestUrl = new URL(request.url);
  const { searchParams, origin } = requestUrl;

  const code = searchParams.get("code");
  const next = searchParams.get("next") || "/admin";

  const oauthError = searchParams.get("error");
  const errorDescription = searchParams.get("error_description");

  // Handle errors returned by Google or Supabase.
  if (oauthError || errorDescription) {
    console.error("OAuth callback error:", {
      error: oauthError,
      description: errorDescription,
    });

    const message =
      errorDescription || oauthError || "oauth_error";

    return NextResponse.redirect(
      new URL(`/login?error=${encodeURIComponent(message)}`, origin)
    );
  }

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=missing_auth_code", origin)
    );
  }

  try {
    const supabase = await createClient();

    // Exchange the authorization code exactly once.
    const { data, error } =
      await supabase.auth.exchangeCodeForSession(code);

    const safeNext =
      next.startsWith("/") && !next.startsWith("//") && !next.includes("\\")
        ? next
        : "/admin";

    if (error) {
      console.warn(
        "Supabase OAuth code exchange warning/error:",
        error.message
      );

      // If the code was already exchanged on a previous pass or duplicate request,
      // verify if a valid session is already established before failing.
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        return NextResponse.redirect(new URL(safeNext, origin));
      }

      return NextResponse.redirect(
        new URL(
          `/login?error=${encodeURIComponent(error.message)}`,
          origin
        )
      );
    }

    if (!data?.user) {
      return NextResponse.redirect(
        new URL("/login?error=authentication_failed", origin)
      );
    }

    return NextResponse.redirect(new URL(safeNext, origin));
  } catch (err) {
    console.error("Unexpected auth callback error:", err);

    return NextResponse.redirect(
      new URL("/login?error=oauth_error", origin)
    );
  }
}
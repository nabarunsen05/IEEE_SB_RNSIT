"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  LogOut,
  Shield,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import Pop from "../components/Pop";
import LiquidSurface from "../components/LiquidSurface";

export default function Login({ initialError, initialEmail }) {
  const { isAuthenticated, signInWithGoogle, logout } = useAdmin();
  const router = useRouter();

  const getFriendlyError = (err) => {
    if (!err) return "";
    const lower = err.toLowerCase();
    if (lower === "oauth_error") {
      return "Google sign-in was interrupted or failed. Please try again with your authorized Google account.";
    }
    if (lower.includes("unsupported provider") || lower.includes("provider is not enabled")) {
      return "Google OAuth provider is not enabled in your Supabase project. In Supabase Dashboard, go to Authentication → Providers → Google and enable it with your Google Cloud Client ID and Client Secret.";
    }
    return err;
  };

  const [error, setError] = useState(getFriendlyError(initialError));
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleGoogleSignIn = async () => {
    setError("");
    setIsSigningIn(true);

    try {
      const res = await signInWithGoogle("/admin");

      if (!res?.success) {
        const msg = res?.message || "";
        const lower = msg.toLowerCase();
        if (lower.includes("unsupported provider") || lower.includes("provider is not enabled")) {
          setError("Google OAuth provider is not enabled in your Supabase project. In Supabase Dashboard, go to Authentication → Providers → Google and enable it with your Google Cloud Client ID and Client Secret.");
        } else {
          setError(msg || "Failed to connect to Google sign-in.");
        }
        setIsSigningIn(false);
      } else if (res?.url) {
        window.location.href = res.url;
      }
    } catch (err) {
      console.error("Google sign in error:", err);
      setError("An unexpected error occurred during sign in. Please try again.");
      setIsSigningIn(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F3F7FA]/75 px-4 py-24 sm:px-6 lg:px-8">
      {/* Background glowing orbs */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#E6F4FB] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-[#E6F4FB] blur-3xl" />

      <Pop className="relative w-full max-w-md">
        <LiquidSurface lift={false} className="rounded-3xl">
        {isAuthenticated ? (
          <div className="frosted-block rounded-3xl border border-[#DCE6EF] bg-white p-8 shadow-[0_18px_55px_rgba(16,36,58,0.10)] text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#A8D8EF] bg-[#E6F4FB] text-[#00629B]">
              <ShieldCheck size={36} />
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#10243A]">
              Already Authenticated
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              You are currently signed in with an active administrator session.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => router.push("/admin")}
                className="ui-btn-liquid flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00629B] to-[#0077B8] px-5 py-3 font-semibold text-white shadow-lg shadow-[#00629B]/25"
              >
                <span>Go to Admin Dashboard</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={async () => {
                  await logout();
                }}
                className="ui-btn-secondary flex items-center justify-center gap-2 rounded-xl border border-[#DCE6EF] bg-white px-5 py-3 font-medium text-slate-600 hover:bg-[#F1F5F9]"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="frosted-block rounded-3xl border border-[#DCE6EF] bg-white p-8 shadow-[0_18px_55px_rgba(16,36,58,0.10)]">
            {/* Header */}
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B8DCEC] bg-[#E6F4FB] text-[#00629B] shadow-sm">
                <Shield size={30} />
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#10243A] sm:text-3xl">
                Admin{" "}
                <span className="text-liquid-shimmer bg-gradient-to-r from-[#00629B] to-[#29A9E0] bg-clip-text text-transparent">
                  Portal
                </span>
              </h1>

              <p className="mt-2 text-xs text-slate-600 sm:text-sm leading-relaxed">
                Executive authentication for IEEE Student Branch RNSIT content administrators.
              </p>
            </div>

            {/* Error banner */}
            {error && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs sm:text-sm text-rose-700">
                <AlertCircle size={18} className="shrink-0 text-rose-500 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Email context if provided */}
            {initialEmail && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 text-center">
                <span>Account attempted: </span>
                <span className="font-semibold text-[#10243A]">{initialEmail}</span>
              </div>
            )}

            {/* Google OAuth Action */}
            <div className="mt-6 space-y-4">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isSigningIn}
                className="ui-btn-secondary group flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE6EF] bg-white px-5 py-3.5 text-sm font-semibold text-[#10243A] shadow-sm hover:border-[#29A9E0] hover:bg-[#F8FAFC] disabled:opacity-60"
              >
                {isSigningIn ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#00629B] border-t-transparent" />
                    <span>Connecting to Google...</span>
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span>Sign in with Google</span>
                  </>
                )}
              </button>

              <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-3.5 text-center text-xs text-sky-900 leading-relaxed">
                <p className="font-semibold text-sky-950">Authorized Personnel Only</p>
                <p className="mt-0.5 text-slate-600">
                  Access is restricted to active administrator accounts registered in the IEEE RNSIT allowlist.
                </p>
              </div>
            </div>

            {/* Return Link */}
            <div className="mt-6 text-center">
              <Link
                href="/"
                className="ui-link-underline text-xs text-slate-500 transition hover:text-[#00629B]"
              >
                ← Return to Public Website
              </Link>
            </div>
          </div>
        )}
        </LiquidSurface>
      </Pop>
    </div>
  );
}

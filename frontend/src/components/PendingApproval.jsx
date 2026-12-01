"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock3, LogOut } from "lucide-react";
import { createClient } from "../lib/supabase/client";

export default function PendingApproval({ email }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  const signOut = async () => {
    if (signingOut) return;

    setSigningOut(true);
    setError("");

    try {
      const supabase = createClient();
      const { error: signOutError } = await supabase.auth.signOut();

      if (signOutError) throw signOutError;

      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setError(err.message || "Could not sign out. Please try again.");
      setSigningOut(false);
    }
  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F4F7FA] px-4 pb-12 pt-28">
      <section
        className="w-full max-w-[468px] rounded-[28px] border border-[#E7EDF2] bg-white px-7 py-8 shadow-[0_12px_40px_rgba(16,36,58,0.07)] sm:px-8 sm:py-9"
        aria-labelledby="pending-approval-title"
      >
        <div className="mx-auto flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-amber-600 shadow-sm">
          <Clock3 size={29} strokeWidth={1.8} />
        </div>

        <h1
          id="pending-approval-title"
          className="mt-5 text-center text-[23px] font-bold tracking-tight text-[#10243A]"
        >
          Approval Pending
        </h1>

        <div className="mt-3 rounded-2xl border border-[#EEF2F6] bg-[#FAFBFC] px-4 py-4 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400">
            Authenticated Account
          </p>
          <p className="mt-1 break-all text-[13px] font-semibold text-[#26384B]">
            {email || "Your Google account"}
          </p>
        </div>

        <p className="mt-4 text-center text-sm font-medium leading-6 text-[#475569]">
          Your Google account has been successfully authenticated, but you
          don&apos;t currently have access to the IEEE RNSIT Student Branch
          Dashboard.
        </p>

        <p className="mt-2 text-center text-sm leading-6 text-slate-500">
          Please contact the Super Admin to request access, or wait until your
          account has been reviewed and approved.
        </p>

        {error && (
          <p role="alert" className="mt-4 text-center text-sm text-rose-600">
            {error}
          </p>
        )}

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-medium text-[#475569] shadow-sm transition hover:bg-slate-50 hover:text-[#10243A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={16} />
            {signingOut ? "Signing out…" : "Sign Out"}
          </button>

          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#475569] shadow-sm transition hover:bg-slate-50 hover:text-[#10243A]"
          >
            <ArrowLeft size={16} />
            Return to Public Website
          </Link>
        </div>
      </section>
    </main>
  );
}

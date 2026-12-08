"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, KeyRound, RefreshCw, ShieldCheck } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function OtpVerificationPage() {
  const router = useRouter();
  const { userProfile, setCustomerLoggedIn, showToast } = useDemo();
  const [digits, setDigits] = useState(["4", "8", "2", "9", "1", "0"]);
  const [timer, setTimer] = useState(28);
  const [error, setError] = useState("");

  useEffect(() => {
    if (timer <= 0) return;
    const t = setTimeout(() => setTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const handleChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) {
      const nextInput = document.getElementById(`otp-${idx + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length !== 6) {
      setError("Please enter all 6 digits of the demo OTP.");
      return;
    }
    setError("");
    setCustomerLoggedIn(true);
    showToast("OTP Verified (Demo)", "Your safety portal is now active.", "success");
    router.push("/portal/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#060913] bg-telemetry-grid flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white">AegisPulse</span>
          </Link>
          <Badge variant="safe" className="text-[10px] font-mono">
            STEP 2 OF 2
          </Badge>
        </div>

        <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center mb-4">
          <KeyRound className="w-5 h-5 text-blue-400" />
        </div>

        <h1 className="text-xl font-semibold text-white">Verify Demo OTP</h1>
        <p className="text-xs text-slate-400 mt-1">
          Simulated 6-digit verification for <span className="text-slate-200">{userProfile.phone}</span>.
          Use demo code <span className="font-mono text-cyan-300">482910</span>.
        </p>

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleVerify} className="mt-6 space-y-5">
          <div className="grid grid-cols-6 gap-2">
            {digits.map((d, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => handleChange(idx, e.target.value)}
                className="h-12 text-center text-lg font-mono font-semibold rounded-lg bg-slate-950/90 border border-white/15 text-white focus:outline-none focus:border-blue-500"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            Verify & Enter Dashboard
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
          <button
            type="button"
            disabled={timer > 0}
            onClick={() => {
              setTimer(30);
              showToast("Demo OTP Resent", "Simulated code 482910 refreshed.", "info");
            }}
            className="inline-flex items-center gap-1.5 text-blue-400 disabled:text-slate-500 hover:text-blue-300"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {timer > 0 ? `Resend in ${timer}s` : "Resend Demo Code"}
          </button>
          <Link href="/register" className="hover:text-white">
            Edit details
          </Link>
        </div>
      </div>
    </div>
  );
}

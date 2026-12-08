"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function CustomerLoginPage() {
  const router = useRouter();
  const { setCustomerLoggedIn, showToast } = useDemo();
  const [identifier, setIdentifier] = useState("aarav.mehta@aegispulse.demo");
  const [password, setPassword] = useState("DemoPass@2026");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || password.length < 6) {
      setError("Please enter a valid email/phone and password (min 6 characters).");
      return;
    }
    setError("");
    setCustomerLoggedIn(true);
    showToast("Demo Login Successful", "Welcome back to AegisPulse Customer Portal.", "success");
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
          <Badge variant="info" className="text-[10px] font-mono">
            DEMO LOGIN
          </Badge>
        </div>

        <h1 className="text-xl font-semibold text-white">Customer Portal Sign In</h1>
        <p className="text-xs text-slate-400 mt-1">
          Simulated frontend authentication. Pre-filled with demo credentials.
        </p>

        {error && (
          <div className="mt-4 p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Email or Mobile Number
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-slate-950/80 border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-slate-950/80 border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-colors"
          >
            Sign In to Portal
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between text-xs text-slate-400">
          <span>
            New here?{" "}
            <Link href="/register" className="text-blue-400 hover:text-blue-300 font-medium">
              Create account
            </Link>
          </span>
          <Link href="/admin/login" className="text-violet-400 hover:text-violet-300 font-medium">
            Admin Login →
          </Link>
        </div>
      </div>
    </div>
  );
}

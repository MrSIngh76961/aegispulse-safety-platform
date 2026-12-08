"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminLoginPage() {
  const router = useRouter();
  const { setAdminLoggedIn, showToast } = useDemo();
  const [email, setEmail] = useState("v.sen@aegispulse.io");
  const [password, setPassword] = useState("AdminOps@2026");
  const [role, setRole] = useState("Super Admin");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoggedIn(true);
    showToast("Admin Console Unlocked (Demo)", `Signed in as ${role}.`, "success");
    router.push("/admin/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#050811] bg-telemetry-grid flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-violet-500/20">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white">AegisPulse Ops</span>
          </Link>
          <Badge variant="violet" className="text-[10px] font-mono">
            ADMIN CONSOLE
          </Badge>
        </div>

        <h1 className="text-xl font-semibold text-white">Operations & Security Login</h1>
        <p className="text-xs text-slate-400 mt-1">
          Simulated enterprise SSO for prototype evaluation.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-slate-950/80 border border-white/10 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-slate-950/80 border border-white/10 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Demo Role Context
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-slate-950/80 border border-white/10 text-sm text-white"
            >
              <option>Super Admin</option>
              <option>Incident Commander</option>
              <option>Support Ops</option>
              <option>Billing Auditor</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white flex items-center justify-center gap-2 shadow-lg shadow-violet-600/25 transition-colors"
          >
            Enter Admin Console
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between text-xs text-slate-400">
          <Link href="/" className="hover:text-white">
            ← Back to Landing
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Customer Login
          </Link>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Lock, ShieldCheck } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { featurePages } from "@/data/publicContent";

export function PublicFooter() {
  const { showToast } = useDemo();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setEmail("");
    showToast("Newsletter Subscribed (Demo)", "Safety briefings queued locally.", "success");
  };

  return (
    <footer className="bg-[#04070f] border-t border-white/10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand & Newsletter */}
        <div className="lg:col-span-4 space-y-5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-base font-bold text-white block leading-none">
                AegisPulse
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                Personal Safety Cloud
              </span>
            </div>
          </Link>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Enterprise-grade personal, family, vehicle, and device safety technology. Built to keep
            households and fleets connected when every second counts.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2 max-w-sm">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Safety & Product Updates
            </label>
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white inline-flex items-center gap-1"
              >
                Join
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>

        {/* Product & Company */}
        <div className="lg:col-span-2 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-white">Company</p>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
            <li><Link href="/solutions" className="hover:text-white">Solutions</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Plans & Pricing</Link></li>
            <li><Link href="/resources" className="hover:text-white">Blog & Resources</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        {/* Core Features */}
        <div className="lg:col-span-3 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-white">
            Safety Capabilities
          </p>
          <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-400">
            {featurePages.slice(0, 7).map((f) => (
              <li key={f.slug}>
                <Link href={`/features/${f.slug}`} className="hover:text-white">
                  {f.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* More Features & Portals */}
        <div className="lg:col-span-3 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-white">
            More Features & Portals
          </p>
          <ul className="space-y-1.5 text-xs text-slate-400">
            {featurePages.slice(7).map((f) => (
              <li key={f.slug}>
                <Link href={`/features/${f.slug}`} className="hover:text-white">
                  {f.title}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-white/8">
              <Link href="/portal/dashboard" className="text-blue-400 hover:text-blue-300 font-medium">
                Customer Portal →
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="text-violet-400 hover:text-violet-300 font-medium inline-flex items-center gap-1">
                <Lock className="w-3 h-3" /> Admin Console →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/8 bg-[#03050b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 AegisPulse Safety Technologies. Phase 1 Interactive Frontend Prototype.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/faq" className="hover:text-slate-300">FAQ & Support</Link>
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms & Conditions</Link>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Globe className="w-3.5 h-3.5" /> Global English
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

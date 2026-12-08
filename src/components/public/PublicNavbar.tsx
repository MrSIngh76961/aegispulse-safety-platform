"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Lock,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { featurePages } from "@/data/publicContent";

const solutionLinks = [
  { href: "/solutions#families", title: "For Families & Parents", desc: "School runs, geofences & circle radar" },
  { href: "/solutions#vehicles", title: "For Vehicle Owners", desc: "Smart Vehicle QR & AI Dashcam" },
  { href: "/solutions#commuters", title: "For Solo Commuters & Seniors", desc: "One-tap SOS, Dummy Call & Medical ID" },
  { href: "/solutions#enterprise", title: "For Fleet & Enterprise", desc: "24/7 dispatch console & RBAC" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"features" | "solutions" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-[#060913]/90 backdrop-blur-xl"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-600/25">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white block leading-none">
              AegisPulse
            </span>
            <span className="text-[10px] text-slate-400 tracking-wider uppercase">
              Safety Cloud
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
          <Link
            href="/"
            className={`hover:text-white transition-colors ${pathname === "/" ? "text-white" : ""}`}
          >
            Home
          </Link>

          {/* Features Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("features")}
          >
            <Link
              href="/features"
              className={`inline-flex items-center gap-1 py-2 hover:text-white transition-colors ${
                pathname.startsWith("/features") ? "text-white" : ""
              }`}
            >
              Features
              <ChevronDown className="w-3.5 h-3.5 opacity-75" />
            </Link>
          </div>

          {/* Solutions Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("solutions")}
          >
            <Link
              href="/solutions"
              className={`inline-flex items-center gap-1 py-2 hover:text-white transition-colors ${
                pathname === "/solutions" ? "text-white" : ""
              }`}
            >
              Solutions
              <ChevronDown className="w-3.5 h-3.5 opacity-75" />
            </Link>
          </div>

          <Link
            href="/how-it-works"
            className={`hover:text-white transition-colors ${
              pathname === "/how-it-works" ? "text-white" : ""
            }`}
          >
            How It Works
          </Link>
          <Link
            href="/pricing"
            className={`hover:text-white transition-colors ${
              pathname === "/pricing" ? "text-white" : ""
            }`}
          >
            Plans
          </Link>
          <Link
            href="/about"
            className={`hover:text-white transition-colors ${
              pathname === "/about" ? "text-white" : ""
            }`}
          >
            About Us
          </Link>
          <Link
            href="/resources"
            className={`hover:text-white transition-colors ${
              pathname === "/resources" ? "text-white" : ""
            }`}
          >
            Resources
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-violet-300 bg-violet-500/10 border border-violet-500/25 hover:bg-violet-500/20 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            Admin
          </Link>
          <Link
            href="/login"
            className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 border border-white/12 hover:bg-white/5 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-lg shadow-blue-600/25 transition-all"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border border-white/10 text-slate-200"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Mega Dropdowns */}
      <AnimatePresence>
        {openMenu === "features" && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#090f1f]/98 border-b border-white/10 shadow-2xl backdrop-blur-xl"
          >
            <div className="max-w-7xl mx-auto px-6 py-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/8">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  13 Integrated Safety Capabilities
                </p>
                <Link
                  href="/features"
                  onClick={() => setOpenMenu(null)}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300"
                >
                  View All Features Overview →
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {featurePages.map((f) => (
                  <Link
                    key={f.slug}
                    href={`/features/${f.slug}`}
                    onClick={() => setOpenMenu(null)}
                    className="p-2.5 rounded-lg hover:bg-white/5 transition-colors group"
                  >
                    <p className="text-xs font-semibold text-white group-hover:text-blue-300">
                      {f.title}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{f.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {openMenu === "solutions" && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#090f1f]/98 border-b border-white/10 shadow-2xl backdrop-blur-xl"
          >
            <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-4 gap-4">
              {solutionLinks.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  onClick={() => setOpenMenu(null)}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/8 hover:border-violet-500/40 transition-colors"
                >
                  <p className="text-sm font-semibold text-white">{s.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080d1a] px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/features", label: "All Features" },
              { href: "/solutions", label: "Solutions" },
              { href: "/how-it-works", label: "How It Works" },
              { href: "/pricing", label: "Plans & Pricing" },
              { href: "/about", label: "About Us" },
              { href: "/resources", label: "Resources" },
              { href: "/faq", label: "FAQ" },
              { href: "/contact", label: "Contact Us" },
              { href: "/portal/dashboard", label: "Customer Portal" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg bg-white/5 text-slate-200 hover:bg-white/10 text-xs font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-white/8 flex gap-2">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 rounded-lg text-center text-xs font-semibold border border-white/15 text-white"
            >
              Login
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-2.5 rounded-lg text-center text-xs font-semibold bg-blue-600 text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

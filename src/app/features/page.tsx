"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, LayoutGrid, MapPin, Play, QrCode, ShieldAlert, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { PublicShell } from "@/components/public/PublicShell";
import { PUBLIC_IMAGES, featurePages } from "@/data/publicContent";

export default function FeaturesHubPage() {
  const [cat, setCat] = useState<string>("ALL");

  const categories = [
    "ALL",
    "Tracking & Mobility",
    "Emergency & Response",
    "Smart QR & Assets",
    "Anti-Theft & AI",
  ];

  const visible =
    cat === "ALL" ? featurePages : featurePages.filter((f) => f.category === cat);

  return (
    <PublicShell>
      {/* 1. Redesigned Hero (600–650px, City Background, Family + Shield Glow + Product Mockup) */}
      <section className="relative min-h-[600px] lg:h-[635px] flex items-center overflow-hidden border-b border-white/10">
        <img
          src={PUBLIC_IMAGES.cityNight}
          alt="City skyline at dusk"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060913]/95 via-[#0b0f24]/85 to-[#14102e]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-0 w-full grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/15 border border-violet-400/35 hover:bg-violet-500/25 hover:border-violet-300/60 hover:scale-[1.03] text-xs font-medium text-violet-200 backdrop-blur-md transition-all duration-200 cursor-default">
              <LayoutGrid className="w-3.5 h-3.5 text-violet-300" />
              Our Features
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              Powerful Safety Features for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-300 to-fuchsia-300">
                Real-World Protection.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Explore a complete suite of safety, tracking and emergency tools designed to keep
              you, your family and your assets secure — anytime, anywhere.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#features-grid"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 hover:-translate-y-0.5 hover:shadow-violet-500/45 text-xs sm:text-sm font-semibold text-white shadow-xl shadow-violet-600/30 transition-all duration-200"
              >
                Explore All Features
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <Link
                href="/portal/dashboard"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/8 hover:bg-white/15 hover:-translate-y-0.5 hover:border-white/35 border border-white/20 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all duration-200"
              >
                <span className="w-5 h-5 rounded-full bg-white text-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                Watch Features
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all duration-200 cursor-default">
                <ShieldCheck className="w-4 h-4 text-violet-400" />
                Personal & Family Safety
              </span>
              <span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all duration-200 cursor-default">
                <MapPin className="w-4 h-4 text-cyan-400" />
                Real-Time Tracking
              </span>
              <span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all duration-200 cursor-default">
                <Zap className="w-4 h-4 text-fuchsia-400" />
                Instant Emergency Support
              </span>
            </div>
          </motion.div>

          {/* Right Visual: Family Photo + Glowing Shield Aura + Product Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Glowing Violet Shield Backdrop */}
            <div className="relative w-full max-w-[520px] flex items-center justify-center">
              <div className="absolute -inset-4 bg-violet-600/20 blur-3xl rounded-full pointer-events-none" />

              {/* Family Image Framed with Shield Glow */}
              <div className="group relative w-[300px] sm:w-[360px] h-[340px] sm:h-[400px] rounded-3xl overflow-hidden border border-violet-400/40 hover:border-violet-300/75 hover:shadow-[0_25px_60px_rgba(139,92,246,0.3)] shadow-2xl shadow-violet-950/60 transition-all duration-300">
                <img
                  src={PUBLIC_IMAGES.heroFamily}
                  alt="Protected family"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d1f]/80 via-transparent to-violet-500/10" />
                {/* Subtle Luminous Shield Ring */}
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                >
                  <path
                    d="M50 6 L88 20 V48 C88 72 70 88 50 95 C30 88 12 72 12 48 V20 Z"
                    fill="none"
                    stroke="rgba(167,139,250,0.85)"
                    strokeWidth="0.9"
                  />
                </svg>
              </div>

              {/* Floating Product Phone Mockup */}
              <div className="relative -ml-14 sm:-ml-20 mt-10 w-[195px] sm:w-[225px] rounded-[28px] bg-[#0b1024]/95 border-2 border-violet-400/45 hover:rotate-0 hover:-translate-y-2 hover:border-violet-300/80 hover:shadow-[0_25px_60px_rgba(139,92,246,0.35)] p-3 shadow-2xl shadow-black/70 backdrop-blur-xl rotate-3 transition-all duration-300">
                <div className="flex items-center justify-between text-[9px] text-slate-400 mb-2">
                  <span>9:41</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                    <ShieldCheck className="w-3 h-3 text-violet-400" />
                    AegisPulse
                  </span>
                  <span>5G</span>
                </div>

                {/* Radar Map Preview */}
                <div className="h-28 sm:h-32 rounded-2xl bg-[#070b18] border border-white/10 relative overflow-hidden p-2">
                  <svg viewBox="0 0 100 60" className="w-full h-full opacity-55">
                    <circle cx="50" cy="30" r="24" stroke="rgba(139,92,246,0.35)" strokeWidth="0.6" fill="none" />
                    <circle cx="50" cy="30" r="14" stroke="rgba(59,130,246,0.45)" strokeWidth="0.6" fill="none" />
                    <path d="M18 42 L50 30 L78 16" stroke="#38bdf8" strokeWidth="1" fill="none" />
                  </svg>
                  <div className="absolute top-3 right-5 w-5 h-5 rounded-full bg-emerald-500 border border-white flex items-center justify-center text-[8px] font-bold text-white">
                    AN
                  </div>
                  <div className="absolute bottom-4 left-6 w-5 h-5 rounded-full bg-blue-500 border border-white flex items-center justify-center text-[8px] font-bold text-white">
                    AM
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-cyan-400/30" />
                </div>

                {/* Bottom Action Tiles: SOS / Live Tracking / QR Safety */}
                <div className="grid grid-cols-3 gap-1.5 mt-2.5">
                  <Link
                    href="/portal/sos"
                    className="rounded-xl bg-rose-600 hover:bg-rose-500 hover:scale-105 py-2 px-1 flex flex-col items-center justify-center gap-1 text-white transition-all duration-200"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span className="text-[8px] font-bold">SOS</span>
                  </Link>
                  <Link
                    href="/portal/tracking"
                    className="rounded-xl bg-white/8 hover:bg-white/15 hover:scale-105 hover:border-cyan-400/50 border border-white/10 py-2 px-1 flex flex-col items-center justify-center gap-1 text-slate-200 transition-all duration-200"
                  >
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-[8px] font-medium text-center leading-tight">
                      Live
                    </span>
                  </Link>
                  <Link
                    href="/portal/qr"
                    className="rounded-xl bg-white/8 hover:bg-white/15 hover:scale-105 hover:border-violet-400/50 border border-white/10 py-2 px-1 flex flex-col items-center justify-center gap-1 text-slate-200 transition-all duration-200"
                  >
                    <QrCode className="w-3.5 h-3.5 text-violet-300" />
                    <span className="text-[8px] font-medium text-center leading-tight">
                      QR Safety
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Filterable Features Grid */}
      <section id="features-grid" className="bg-[#080d1a] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold hover:-translate-y-0.5 transition-all duration-200 ${
                  cat === c
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                    : "bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9 pt-4">
            {visible.map((f) => (
              <Link
                key={f.slug}
                href={`/features/${f.slug}`}
                className="relative group surface-card rounded-2xl flex flex-col hover:-translate-y-1.5 hover:border-violet-400/50 hover:shadow-[0_20px_50px_rgba(139,92,246,0.2)] transition-all duration-300"
              >
                {/* Top Border Pill (Centered) */}
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3 py-1 rounded-full bg-[#0d1424] border border-white/20 text-[10px] font-semibold text-slate-200 shadow-lg group-hover:bg-white group-hover:border-white group-hover:text-slate-900 transition-all duration-200">
                  {f.availability}
                </span>

                {/* Image Container + Middle Border Category Pill */}
                <div className="relative h-48">
                  <div className="w-full h-full overflow-hidden rounded-t-2xl relative">
                    <img
                      src={f.heroImage}
                      alt={f.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1424] via-transparent to-transparent" />
                  </div>

                  {/* Image-to-Content Border Pill (Centered) */}
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3 py-1 rounded-full bg-[#131933] border border-violet-400/40 text-[10px] font-semibold text-violet-300 uppercase tracking-wider shadow-md group-hover:bg-violet-600 group-hover:border-violet-500 group-hover:text-white transition-all duration-200">
                    {f.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="px-5 pb-5 pt-6 flex-1 flex flex-col justify-between gap-3 rounded-b-2xl group-hover:bg-white transition-colors duration-300">
                  <div>
                    <h2 className="text-lg font-semibold text-white group-hover:text-slate-900 transition-colors duration-200">
                      {f.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-600 mt-1.5 line-clamp-2 transition-colors duration-200">
                      {f.heroSubtitle}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-blue-400 group-hover:text-blue-600 inline-flex items-center gap-1 transition-colors duration-200">
                    Explore Feature <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Light Surface CTA */}
      <section className="bg-slate-50 text-slate-900 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Want to see all modules live?</h2>
            <p className="text-sm text-slate-600 mt-1">
              Open the interactive Customer Portal or Admin Console with pre-loaded demo data.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/portal/dashboard"
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 hover:-translate-y-0.5 hover:shadow-lg text-xs font-semibold text-white transition-all duration-200"
            >
              Customer Portal
            </Link>
            <Link
              href="/admin/login"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-lg text-xs font-semibold text-white transition-all duration-200"
            >
              Admin Console
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

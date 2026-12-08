"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { FeaturePageData, featurePages } from "@/data/publicContent";
import { PublicShell } from "./PublicShell";
import { Badge } from "@/components/ui/Badge";
import { InteractiveMap } from "@/components/ui/InteractiveMap";
import { QRGenerator } from "@/components/ui/QRGenerator";
import { initialFamilyMembers } from "@/data/mockData";

export function FeaturePageView({ feature }: { feature: FeaturePageData }) {
  const related = featurePages.filter((f) => feature.relatedSlugs.includes(f.slug));

  return (
    <PublicShell>
      {/* SECTION 1 — CINEMATIC HERO WITH BACKGROUND IMAGE */}
      <section className="relative min-h-[72vh] flex items-center overflow-hidden border-b border-white/10">
        <img
          src={feature.heroImage}
          alt={feature.title}
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060913]/95 via-[#060913]/80 to-[#0f172a]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28 w-full">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="violet">{feature.category}</Badge>
              <Badge
                variant={
                  feature.availability === "Available in Web Portal"
                    ? "safe"
                    : feature.availability === "Web Preview + Future Mobile App"
                      ? "info"
                      : "caution"
                }
              >
                {feature.availability}
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
              {feature.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {feature.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={feature.portalHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 transition-all"
              >
                Try in Customer Portal
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-sm font-semibold text-white backdrop-blur-md transition-all"
              >
                How It Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — LIGHT SURFACE OVERVIEW (IMAGE + CONTENT) */}
      <section className="bg-slate-50 text-slate-900 py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {feature.tagline}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {feature.introTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{feature.introBody}</p>
            <ul className="space-y-3 pt-2">
              {feature.introBullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-[16/10]">
              <img
                src={feature.secondaryImage}
                alt={feature.introTitle}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — FULL-WIDTH PHOTOGRAPHIC STORYTELLING */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <img
          src={feature.showcaseImage}
          alt={feature.storyHeadline}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/85 via-[#0b1024]/75 to-[#060913]/90" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <Badge variant="info" className="mx-auto">
            Real-World Protection
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            {feature.storyHeadline}
          </h2>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            {feature.storyBody}
          </p>
        </div>
      </section>

      {/* SECTION 4 — DETAILED CAPABILITIES GRID */}
      <section className="bg-[#080d1a] py-16 lg:py-24 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <Badge variant="violet" className="mb-3">
              Core Capabilities
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              Everything Built Into {feature.title}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {feature.capabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className="surface-card surface-card-hover rounded-2xl p-6 space-y-2.5"
              >
                <span className="text-xs font-mono text-violet-400">0{idx + 1}</span>
                <h3 className="text-base font-semibold text-white">{cap.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — INTERACTIVE PRODUCT SHOWCASE & REAL-LIFE USE CASES */}
      <section className="bg-[#060913] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              Interactive Experience & Roadmap
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Real-Life Scenarios & Platform Availability
            </h2>

            <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-start gap-3 text-xs text-slate-200">
              <Smartphone className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">
                  Current Status: {feature.availability}
                </p>
                <p className="text-slate-400 mt-0.5">
                  Interactive UI workflows are live in the Web Customer Portal today. Hardware
                  sensors (background GPS, SIM-tray detection, AI Dashcam edge streaming) are
                  architected for Phase 2 iOS & Android apps.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {feature.useCases.map((u) => (
                <div
                  key={u.title}
                  className="p-4 rounded-xl bg-slate-950/70 border border-white/8"
                >
                  <h3 className="text-sm font-semibold text-white">{u.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{u.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            {feature.slug === "qr-safety" ? (
              <div className="surface-card rounded-2xl p-8 flex flex-col items-center text-center gap-4">
                <Badge variant="safe">Live Frontend QR Preview</Badge>
                <QRGenerator value="AEGIS-VEH-KA01-9921" label="AEGIS-VEH-KA01-9921" sizePx={200} />
                <p className="text-xs text-slate-400 max-w-sm">
                  Create, customize, and download Personal or Vehicle QR tags directly inside the
                  Customer Portal.
                </p>
              </div>
            ) : (
              <InteractiveMap
                members={initialFamilyMembers}
                heightClass="h-[380px]"
                badgeText={`${feature.title.toUpperCase()} • DEMO VIEW`}
              />
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6 — RELATED FEATURES & FINAL CTA */}
      <section className="relative py-16 lg:py-20 border-t border-white/10 bg-gradient-to-b from-[#0b1120] to-[#060913]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
              Explore Related Capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/features/${r.slug}`}
                  className="group surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="h-40 overflow-hidden relative">
                    <img
                      src={r.heroImage}
                      alt={r.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1424] via-transparent to-transparent" />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs font-medium text-blue-400">{r.category}</p>
                    <h3 className="text-base font-semibold text-white group-hover:text-blue-300">
                      {r.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">{r.heroSubtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-8 sm:p-10 bg-gradient-to-r from-blue-950/80 via-indigo-950/70 to-violet-950/80 border border-violet-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white">
                Experience {feature.title} in Action
              </h3>
              <p className="text-sm text-slate-300">
                Launch the interactive Customer Portal or create a demo account in seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={feature.portalHref}
                className="px-5 py-3 rounded-xl bg-white text-slate-950 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors"
              >
                Open in Portal
              </Link>
              <Link
                href="/register"
                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

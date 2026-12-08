"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Laptop,
  MapPin,
  Play,
  QrCode,
  Route,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  UserPlus,
  Users,
} from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { PUBLIC_IMAGES } from "@/data/publicContent";

const steps = [
  {
    step: "Step 01",
    title: "Register & Verify",
    desc: "Create your account and verify your mobile number with OTP.",
    icon: UserPlus,
  },
  {
    step: "Step 02",
    title: "Build Your Circle",
    desc: "Add family members, trusted contacts, and vehicles.",
    icon: Users,
  },
  {
    step: "Step 03",
    title: "Activate Key Features",
    desc: "Generate QR codes, set geofences, and enable SOS & tracking.",
    icon: QrCode,
  },
  {
    step: "Step 04",
    title: "Stay Protected",
    desc: "Monitor locations, receive instant alerts, and get help when it matters most.",
    icon: ShieldCheck,
  },
];

const keyCapabilities = [
  {
    title: "Live Tracking",
    desc: "Know the real-time location of your loved ones.",
    href: "/features/live-location-tracking",
    icon: MapPin,
  },
  {
    title: "Emergency SOS",
    desc: "Get instant help with location sharing.",
    href: "/features/emergency-sos",
    icon: ShieldAlert,
  },
  {
    title: "QR Safety",
    desc: "Use personal & vehicle QRs for quick identification.",
    href: "/features/qr-safety",
    icon: QrCode,
  },
  {
    title: "Anti-Theft",
    desc: "Get alerts for suspicious activity and keep your devices secure.",
    href: "/features/anti-theft",
    icon: ShieldCheck,
  },
  {
    title: "Journey History",
    desc: "View past routes, travel details and speed insights.",
    href: "/features/journey-tracking",
    icon: Route,
  },
  {
    title: "Smart Alerts",
    desc: "Stay informed with real-time notifications.",
    href: "/features/smart-notifications",
    icon: Bell,
  },
];

export default function HowItWorksPage() {
  return (
    <PublicShell>
      {/* SECTION 1 – HERO using /images/Family Adventure Under Neon Protection.png (2172x724) */}
      <section className="relative bg-[#070917] overflow-hidden border-b border-white/10">
        <img
          src="/images/Family%20Adventure%20Under%20Neon%20Protection.png"
          alt="Family Adventure Under Neon Protection"
          className="w-full h-auto block"
        />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#070917]/92 via-[#090c1f]/60 to-transparent pointer-events-none" />

        <div className="lg:absolute lg:inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-0 w-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-xl space-y-4"
            >
              <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/5 border border-white/15 hover:bg-white/12 hover:border-violet-400/50 hover:scale-[1.03] text-xs font-medium text-slate-200 backdrop-blur-md transition-all duration-200 cursor-default">
                How It Works
              </div>

              <h1 className="text-2xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                A Simple, Powerful
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400">
                  Safety Process
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                Get started in minutes. Set up your safety circle, enable key features, and stay
                connected and protected — anytime, anywhere.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/register"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 hover:-translate-y-0.5 hover:shadow-violet-500/45 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all duration-200"
                >
                  Get Started Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <a
                  href="#see-in-action"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/12 hover:-translate-y-0.5 hover:border-white/35 border border-white/20 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all duration-200"
                >
                  <span className="w-5 h-5 rounded-full bg-white text-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </span>
                  Watch How It Works
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – FOUR SIMPLE STEPS (Light Lavender) */}
      <section className="bg-gradient-to-b from-[#f7f5ff] to-[#f1edff] text-slate-900 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              Get Started in Minutes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">
              Four Simple Steps to Get Started
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              From registration to real-time protection — it&apos;s quick, easy and hassle-free.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="relative flex items-stretch">
                  <div className="group w-full rounded-2xl p-6 bg-white/95 border border-purple-200/70 shadow-sm hover:-translate-y-1.5 hover:bg-[#111530] hover:shadow-[0_20px_50px_rgba(109,40,217,0.28)] hover:border-violet-400/70 transition-all duration-300 space-y-3 cursor-default">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 group-hover:scale-110 group-hover:bg-violet-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-200">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 group-hover:bg-violet-500/25 group-hover:text-violet-200 text-[11px] font-semibold transition-colors duration-200">
                        {s.step}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0f172a] pt-1 group-hover:text-white transition-colors duration-200">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors duration-200">{s.desc}</p>
                  </div>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="hidden lg:block w-4 h-4 text-violet-400 absolute -right-4 top-1/2 -translate-y-1/2 z-10" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 – SEE IT IN ACTION (Dark Navy + Laptop Dashboard & Mobile SOS Mockup) */}
      <section
        id="see-in-action"
        className="relative bg-gradient-to-b from-[#070917] via-[#0c0f24] to-[#070917] py-16 lg:py-24 overflow-hidden"
      >
        <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[480px] h-[360px] bg-violet-600/18 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Product Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              See It in Action
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              A complete safety ecosystem that keeps you, your family and your assets connected in
              real time.
            </p>
            <div className="space-y-3 pt-1">
              {[
                "Real-time location tracking",
                "Instant SOS alerts",
                "QR-based identification",
                "Family and vehicle management",
              ].map((item) => (
                <div key={item} className="group flex items-center gap-2.5 text-sm text-slate-200 hover:text-white hover:translate-x-1.5 transition-all duration-200 cursor-default">
                  <CheckCircle2 className="w-4 h-4 text-violet-400 group-hover:scale-110 shrink-0 transition-transform duration-200" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Laptop Dashboard + Mobile SOS Mockup */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div className="relative w-full max-w-[620px]">
              {/* Laptop Frame */}
              <div className="rounded-2xl bg-[#0d1226] border border-white/15 hover:border-violet-400/50 hover:shadow-[0_25px_60px_rgba(139,92,246,0.22)] shadow-2xl overflow-hidden transition-all duration-300">
                <div className="h-7 bg-[#080b18] border-b border-white/10 px-3 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  <span className="ml-3 text-[10px] text-slate-400 font-medium">AegisPulse Web Portal</span>
                </div>

                <div className="grid grid-cols-12 min-h-[270px]">
                  {/* Mini Sidebar */}
                  <div className="col-span-3 bg-[#090d1e] border-r border-white/8 p-3 space-y-1.5 text-[10px] text-slate-400">
                    {["Dashboard", "Live Tracking", "Family", "SOS", "QR Safety", "Vehicles", "Settings"].map(
                      (nav, i) => (
                        <div
                          key={nav}
                          className={`px-2 py-1.5 rounded-md ${
                            i === 1
                              ? "bg-violet-600/30 text-violet-200 font-semibold"
                              : "text-slate-400"
                          }`}
                        >
                          {nav}
                        </div>
                      )
                    )}
                  </div>

                  {/* Mini Map */}
                  <div className="col-span-5 bg-[#070b18] relative p-3 overflow-hidden">
                    <svg viewBox="0 0 100 80" className="w-full h-full opacity-55">
                      <path d="M10 65 Q45 45 82 22" stroke="#38bdf8" strokeWidth="1.2" fill="none" />
                      <path d="M20 15 L75 70" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
                    </svg>
                    <div className="absolute top-8 left-12 w-7 h-7 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                      AM
                    </div>
                    <div className="absolute top-6 right-8 w-7 h-7 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                      AN
                    </div>
                    <div className="absolute bottom-8 left-1/2 w-7 h-7 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                      RM
                    </div>
                  </div>

                  {/* Mini Family List */}
                  <div className="col-span-4 bg-[#0b1022] border-l border-white/8 p-3 space-y-2">
                    <p className="text-[10px] font-semibold text-white">Family Tracking</p>
                    <p className="text-[9px] text-emerald-400">3 Members Online</p>
                    <div className="space-y-1.5 pt-1">
                      {[
                        { name: "You", loc: "At Home • Now" },
                        { name: "Ananya", loc: "Office • 2m ago" },
                        { name: "Rohan", loc: "School • 4m ago" },
                      ].map((m) => (
                        <div key={m.name} className="p-1.5 rounded-lg bg-white/5 text-[9px]">
                          <p className="font-semibold text-white">{m.name}</p>
                          <p className="text-slate-400">{m.loc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile SOS Phone */}
              <div className="hidden sm:flex flex-col items-center justify-between w-40 h-72 rounded-[26px] bg-[#0b0f21] border-2 border-violet-400/45 hover:-translate-y-2 hover:border-violet-300/80 hover:shadow-[0_25px_55px_rgba(139,92,246,0.35)] p-3.5 shadow-2xl absolute -right-4 -bottom-6 transition-all duration-300">
                <div className="w-full flex justify-between text-[8px] text-slate-400">
                  <span>9:41</span>
                  <span>5G</span>
                </div>
                <div className="text-center space-y-1.5">
                  <ShieldAlert className="w-6 h-6 text-rose-400 mx-auto" />
                  <p className="text-xs font-bold text-white">Emergency SOS</p>
                  <p className="text-[9px] text-slate-400 leading-tight">
                    Get instant help and share your live location.
                  </p>
                </div>
                <Link
                  href="/portal/sos"
                  className="w-20 h-20 rounded-full bg-gradient-to-b from-rose-500 to-rose-600 hover:scale-110 border-4 border-rose-300/35 flex items-center justify-center text-white text-sm font-bold shadow-xl shadow-rose-600/50 animate-sos-pulse transition-transform duration-200"
                >
                  SOS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – KEY CAPABILITIES AT A GLANCE (Light Lavender) */}
      <section className="bg-[#f4f1ff] text-slate-900 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              What You Can Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">
              Key Capabilities at a Glance
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              A complete set of tools designed for everyday safety and peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-9 pt-4">
            {keyCapabilities.map((c) => {
              const Icon = c.icon;
              return (
                <Link
                  key={c.title}
                  href={c.href}
                  className="relative group rounded-2xl px-4 pb-5 pt-9 bg-white/95 border border-purple-200/70 shadow-sm hover:-translate-y-1.5 hover:bg-[#111530] hover:shadow-[0_20px_50px_rgba(109,40,217,0.28)] hover:border-violet-400/70 transition-all duration-300 text-center space-y-2"
                >
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-violet-100 border border-purple-200 text-violet-600 group-hover:scale-110 group-hover:bg-violet-600 group-hover:border-violet-400 group-hover:text-white flex items-center justify-center shadow-md transition-all duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0f172a] group-hover:text-white transition-colors duration-200">
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate-600 group-hover:text-slate-300 leading-relaxed transition-colors duration-200">{c.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 & 6 – PLATFORM JOURNEY + PURPLE GRADIENT CTA BANNER */}
      <section className="relative py-20 lg:py-24 overflow-hidden">
        <img
          src={PUBLIC_IMAGES.vehicleHighway}
          alt="Platform rollout scenic road"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070917]/92 via-[#110e29]/84 to-[#070917]/95" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">
                Platform Rollout
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Our Platform Journey
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                A phased approach to deliver a powerful and seamless safety experience across web
                and mobile.
              </p>
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5 relative items-stretch">
              <div className="rounded-2xl p-6 bg-[#0d1124]/85 border border-white/15 hover:-translate-y-1.5 hover:border-emerald-400/50 hover:shadow-[0_20px_50px_rgba(16,185,129,0.16)] backdrop-blur-xl space-y-4 transition-all duration-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                    <Laptop className="w-4 h-4 text-violet-400" />
                    Phase 1 – Web Platform
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-semibold">
                    Live Now
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Customer Portal &amp; Admin Console</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Family &amp; Vehicle Management</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> QR Safety, SOS &amp; Notifications</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Real-time Tracking &amp; Reports</li>
                </ul>
              </div>

              <div className="rounded-2xl p-6 bg-[#0d1124]/85 border border-white/15 hover:-translate-y-1.5 hover:border-violet-400/50 hover:shadow-[0_20px_50px_rgba(139,92,246,0.2)] backdrop-blur-xl space-y-4 transition-all duration-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                    <Smartphone className="w-4 h-4 text-violet-400" />
                    Phase 2 – Mobile Apps
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-500/25 border border-violet-400/40 text-violet-200 text-[10px] font-semibold">
                    Coming Soon
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> Native Android &amp; iOS Applications</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> Background GPS &amp; Geofencing</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> AI Dashcam &amp; Advanced Alerts</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-violet-400" /> Device Security &amp; Anti-Theft</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Rounded Purple Gradient CTA Banner */}
          <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#5b21b6]/90 via-[#6d28d9]/85 to-[#4338ca]/90 border border-violet-400/35 hover:border-violet-300/70 hover:shadow-[0_24px_60px_rgba(139,92,246,0.35)] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-300">
            <div className="space-y-1.5 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Ready to Experience It Yourself?
              </h2>
              <p className="text-xs sm:text-sm text-violet-100">
                Create your account today and take the first step towards a safer, more connected
                life.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 hover:bg-slate-100 hover:-translate-y-0.5 text-xs sm:text-sm font-semibold shadow-lg transition-all duration-200"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="/features"
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 hover:-translate-y-0.5 border border-white/25 text-white text-xs sm:text-sm font-semibold transition-all duration-200"
              >
                View All Features
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Car,
  CheckCircle2,
  Lock,
  MapPin,
  PhoneCall,
  QrCode,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { PUBLIC_IMAGES } from "@/data/publicContent";

const quickStripItems = [
  { label: "Live Location Tracking", href: "/features/live-location-tracking", icon: MapPin, color: "text-violet-400" },
  { label: "Emergency SOS Alerts", href: "/features/emergency-sos", icon: ShieldAlert, color: "text-rose-400" },
  { label: "QR Safety System", href: "/features/qr-safety", icon: QrCode, color: "text-blue-400" },
  { label: "Anti-Theft Protection", href: "/features/anti-theft", icon: Lock, color: "text-purple-400" },
  { label: "AI Dashcam Monitoring", href: "/features/ai-dashcam", icon: Video, color: "text-indigo-400" },
  { label: "Dummy Call Support", href: "/features/dummy-call", icon: PhoneCall, color: "text-emerald-400" },
];

const realLifeFeatures = [
  {
    title: "Live Tracking",
    desc: "See real-time location of your family and loved ones.",
    href: "/features/live-location-tracking",
    icon: MapPin,
    iconBg: "bg-blue-600/20 text-blue-400 border-blue-500/30",
  },
  {
    title: "Emergency SOS",
    desc: "Get instant help with one tap and alert your emergency contacts.",
    href: "/features/emergency-sos",
    icon: ShieldAlert,
    iconBg: "bg-rose-600/20 text-rose-400 border-rose-500/30",
  },
  {
    title: "QR Safety System",
    desc: "Create and manage QR codes for people, vehicles and assets.",
    href: "/features/qr-safety",
    icon: QrCode,
    iconBg: "bg-indigo-600/20 text-indigo-400 border-indigo-500/30",
  },
  {
    title: "Anti-Theft Protection",
    desc: "Detect suspicious activity, SIM changes and device theft.",
    href: "/features/anti-theft",
    icon: Lock,
    iconBg: "bg-purple-600/20 text-purple-400 border-purple-500/30",
  },
  {
    title: "AI Dashcam",
    desc: "Record, analyze and monitor your journeys with smart insights.",
    href: "/features/ai-dashcam",
    icon: Video,
    iconBg: "bg-violet-600/20 text-violet-400 border-violet-500/30",
  },
  {
    title: "Dummy Call",
    desc: "Get a fake incoming call when you feel unsafe.",
    href: "/features/dummy-call",
    icon: PhoneCall,
    iconBg: "bg-emerald-600/20 text-emerald-400 border-emerald-500/30",
  },
  {
    title: "Video Calling",
    desc: "Connect with your family instantly with secure video calls.",
    href: "/features/video-calling",
    icon: Video,
    iconBg: "bg-fuchsia-600/20 text-fuchsia-400 border-fuchsia-500/30",
  },
  {
    title: "Instant Notifications",
    desc: "Receive real-time alerts via app, SMS and WhatsApp.",
    href: "/features/smart-notifications",
    icon: Bell,
    iconBg: "bg-amber-600/20 text-amber-400 border-amber-500/30",
  },
];

export default function HomePage() {
  return (
    <PublicShell>
      {/* RESTORED HERO SECTION (from before last request) */}
      <section className="relative overflow-hidden bg-telemetry-grid border-b border-white/8">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-blue-600/15 blur-[140px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-medium text-blue-300 hover:bg-blue-500/20 hover:border-blue-400/50 hover:scale-[1.02] transition-all duration-200 cursor-default">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              All-in-One Family, Vehicle & Device Safety Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.08]">
              Always Connected.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300">
                Always Protected.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              AegisPulse unifies live family GPS tracking, one-tap SOS dispatch, privacy-masked
              vehicle QR tags, and anti-theft device defense into one intelligent command platform.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:-translate-y-0.5 hover:shadow-blue-500/40 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 transition-all duration-200"
              >
                Start Free Protection
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                href="/portal/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/12 hover:-translate-y-0.5 hover:border-white/30 border border-white/12 text-sm font-semibold text-white transition-all duration-200"
              >
                Explore Live Portal
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 hover:text-slate-100 hover:translate-x-0.5 transition-all duration-200 cursor-default">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                WhatsApp, SMS & IVR Escalation
              </span>
              <span className="inline-flex items-center gap-1.5 hover:text-slate-100 hover:translate-x-0.5 transition-all duration-200 cursor-default">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Masked QR Calling
              </span>
              <span className="inline-flex items-center gap-1.5 hover:text-slate-100 hover:translate-x-0.5 transition-all duration-200 cursor-default">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                SIM-Tamper Defense
              </span>
            </div>
          </motion.div>

          {/* Restored Hero Visual: Realistic Command Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl p-5 sm:p-6 bg-gradient-to-b from-[#11192d]/95 to-[#0a101f]/95 border border-white/12 hover:border-blue-400/35 hover:shadow-[0_20px_50px_rgba(59,130,246,0.18)] shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between pb-4 border-b border-white/8">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-white">
                    Mehta Family Circle • Live Shield
                  </span>
                </div>
                <Badge variant="safe" dot>
                  4 / 4 Safe
                </Badge>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5 mt-4">
                <div className="p-4 rounded-xl bg-slate-950/75 border border-white/8 hover:border-cyan-400/45 hover:bg-slate-900/90 hover:-translate-y-0.5 transition-all duration-200 space-y-2 cursor-default">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Ananya (Commute)</span>
                    <span className="text-cyan-400 font-mono">42 km/h</span>
                  </div>
                  <p className="text-sm font-semibold text-white">Outer Ring Rd, Bellandur</p>
                  <p className="text-[11px] text-emerald-400">Inside Work Corridor • Bat 74%</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/75 border border-white/8 hover:border-emerald-400/45 hover:bg-slate-900/90 hover:-translate-y-0.5 transition-all duration-200 space-y-2 cursor-default">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Rohan (School)</span>
                    <span className="text-emerald-400 font-mono">Arrived</span>
                  </div>
                  <p className="text-sm font-semibold text-white">NPS Koramangala</p>
                  <p className="text-[11px] text-slate-400">Geofence Verified • Bat 91%</p>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-slate-950/80 border border-white/8 hover:border-rose-400/45 hover:bg-rose-950/25 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-5 h-5 text-rose-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      SOS & Crash Detection Armed
                    </p>
                    <p className="text-[11px] text-slate-400">
                      4 Emergency Contacts • WhatsApp + IVR Ready
                    </p>
                  </div>
                </div>
                <Link
                  href="/portal/sos"
                  className="px-3 py-1.5 rounded-lg bg-rose-600/20 border border-rose-500/40 text-xs font-semibold text-rose-300 hover:bg-rose-600 hover:text-white hover:scale-105 transition-all duration-200 shrink-0"
                >
                  Test SOS
                </Link>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/6 hover:border-emerald-400/40 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                  <p className="text-xs font-semibold text-white">Vehicle QR</p>
                  <p className="text-[10px] text-emerald-400 mt-0.5">Masked Active</p>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/6 hover:border-cyan-400/40 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                  <p className="text-xs font-semibold text-white">SIM Guard</p>
                  <p className="text-[10px] text-cyan-400 mt-0.5">Tamper Locked</p>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/6 hover:border-violet-400/40 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                  <p className="text-xs font-semibold text-white">AI Dashcam</p>
                  <p className="text-[10px] text-violet-400 mt-0.5">Cloud Synced</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* QUICK FEATURE STRIP (white section BG, dark inner bar) */}
      <section className="bg-white py-6 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#101326] border border-white/10 hover:border-violet-500/30 p-2.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 shadow-xl transition-colors duration-300">
            {quickStripItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-white/10 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 group-hover:scale-110 group-hover:border-violet-400/45 flex items-center justify-center shrink-0 transition-all duration-200">
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <span className="text-xs font-medium text-slate-200 group-hover:text-white leading-tight transition-colors">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: MORE THAN TRACKING — A COMPLETE SAFETY NETWORK (Mobile App Mockups + Checklist) */}
      <section className="relative bg-gradient-to-b from-[#080a16] via-[#0c0f22] to-[#080a16] py-20 lg:py-28 overflow-hidden">
        <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-violet-600/15 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left: Overlapping Dual Mobile App Mockups */}
          <div className="lg:col-span-6 flex items-center justify-center relative py-6">
            <div className="relative flex items-center">
              {/* Back Phone: My Family */}
              <div className="w-52 sm:w-56 rounded-[28px] bg-[#0b0f1f] border border-white/15 p-3.5 shadow-2xl -rotate-6 -mr-14 opacity-90 hidden sm:block hover:rotate-0 hover:scale-[1.03] hover:z-20 hover:border-violet-400/45 transition-all duration-300">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-3">
                  <span>9:41</span>
                  <span className="font-semibold text-white">My Family</span>
                  <span>•••</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { name: "Ananya", dist: "Live • 1.2 km", color: "bg-cyan-500" },
                    { name: "Rohan", dist: "Live • 3.4 km", color: "bg-emerald-500" },
                    { name: "Meera", dist: "Live • 5.6 km", color: "bg-amber-500" },
                  ].map((m) => (
                    <div
                      key={m.name}
                      className="p-2.5 rounded-xl bg-white/5 border border-white/8 hover:bg-white/10 hover:translate-x-1 transition-all duration-200 flex items-center gap-2.5 cursor-default"
                    >
                      <div className={`w-7 h-7 rounded-full ${m.color} flex items-center justify-center text-[10px] font-bold text-white`}>
                        {m.name[0]}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{m.name}</p>
                        <p className="text-[10px] text-emerald-400">{m.dist}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Front Phone: Active Safety + Map + SOS */}
              <div className="w-64 sm:w-72 rounded-[32px] bg-[#0d1226] border-2 border-violet-500/35 hover:-translate-y-1.5 hover:border-violet-400/65 hover:shadow-[0_25px_60px_rgba(139,92,246,0.3)] p-4 shadow-2xl shadow-violet-950/50 relative z-10 transition-all duration-300">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-3">
                  <span>9:41</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                    <ShieldCheck className="w-3.5 h-3.5 text-violet-400" />
                    AegisPulse
                  </span>
                  <span>5G</span>
                </div>

                <p className="text-xs text-slate-300">Hello, Aarav</p>
                <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Your Safety is Active
                </div>

                {/* Mini Radar Map */}
                <div className="mt-3 h-36 rounded-2xl bg-[#070b18] border border-white/10 relative overflow-hidden p-3">
                  <svg viewBox="0 0 100 60" className="w-full h-full opacity-50">
                    <path d="M0 30 Q40 15 100 35" stroke="#3b82f6" strokeWidth="1" fill="none" />
                    <path d="M25 0 L65 60" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
                  </svg>
                  <div className="absolute top-6 left-10 w-6 h-6 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                    AM
                  </div>
                  <div className="absolute bottom-5 right-10 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                    AN
                  </div>
                </div>

                {/* Big SOS Button */}
                <Link
                  href="/portal/sos"
                  className="mt-3 w-full py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 hover:scale-[1.03] hover:shadow-rose-500/50 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-600/35 transition-all duration-200"
                >
                  <ShieldAlert className="w-4 h-4" />
                  SOS Emergency
                </Link>

                {/* Bottom Tab Bar */}
                <div className="mt-3 pt-2 border-t border-white/10 grid grid-cols-4 text-center text-[9px] text-slate-400">
                  <span className="text-violet-300 font-semibold hover:text-white cursor-pointer transition-colors">Tracking</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Family</span>
                  <span className="hover:text-white cursor-pointer transition-colors">QR</span>
                  <span className="hover:text-white cursor-pointer transition-colors">More</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Copy & 6 Checkmark Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Complete Safety Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              More Than Tracking —{" "}
              <span className="block">A Complete Safety Network</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Stay in control of your safety and your loved ones with powerful tools, real-time
              alerts and intelligent protection features.
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {[
                "Real-Time Location Sharing",
                "Anti-Theft & Device Protection",
                "Emergency SOS with Live Updates",
                "AI Dashcam & Journey Insights",
                "Vehicle & Personal QR Safety",
                "Instant Alerts via SMS & WhatsApp",
              ].map((item) => (
                <div key={item} className="group flex items-center gap-2.5 text-sm text-slate-200 hover:text-white hover:translate-x-1.5 transition-all duration-200 cursor-default">
                  <CheckCircle2 className="w-4 h-4 text-violet-400 group-hover:scale-110 shrink-0 transition-transform duration-200" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/features"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 hover:-translate-y-0.5 hover:shadow-violet-500/40 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all duration-200"
              >
                Explore All Features
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: HOW IT WORKS — GET STARTED IN 3 SIMPLE STEPS (Full-Width Scenic Photo) */}
      <section className="relative py-20 lg:py-28 overflow-hidden border-y border-white/10">
        <img
          src={PUBLIC_IMAGES.vehicleHighway}
          alt="Scenic highway at dusk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d1e]/85 via-[#181236]/75 to-[#080a16]/95" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Get Started in 3 Simple Steps
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Set up your safety network in minutes and stay protected, always.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-x-6 gap-y-10 pt-6">
            {[
              {
                num: "1. Create Your Account",
                desc: "Sign up and verify your mobile number with OTP.",
                icon: Users,
              },
              {
                num: "2. Add Your Circle",
                desc: "Add family members, emergency contacts and your vehicles.",
                icon: Shield,
              },
              {
                num: "3. Stay Protected",
                desc: "Use powerful safety features, get real-time alerts and stay in control.",
                icon: ShieldCheck,
              },
            ].map((step) => (
              <div
                key={step.num}
                className="relative group rounded-2xl px-6 pb-6 pt-10 bg-[#0d1124]/85 border border-white/15 hover:-translate-y-1.5 hover:border-violet-400/55 hover:bg-[#141936]/90 hover:shadow-[0_20px_50px_rgba(139,92,246,0.22)] backdrop-blur-xl text-center space-y-2.5 shadow-xl transition-all duration-300 cursor-default"
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#1b163b] border border-violet-400/50 group-hover:scale-110 group-hover:bg-violet-600/40 group-hover:border-violet-300 flex items-center justify-center shadow-lg shadow-violet-950/60 transition-all duration-300">
                  <step.icon className="w-5 h-5 text-violet-300" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-violet-200 transition-colors">{step.num}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: POWERFUL FEATURES — BUILT FOR REAL-LIFE SAFETY (8-Card Grid) */}
      <section className="bg-[#080a16] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Powerful Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Built for Real-Life Safety
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              A comprehensive suite of safety tools designed for individuals, families and
              vehicles.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {realLifeFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  key={f.title}
                  href={f.href}
                  className="group rounded-2xl p-5 bg-[#0f1328]/90 border border-white/10 hover:-translate-y-1.5 hover:bg-[#151a38] hover:border-violet-400/55 hover:shadow-[0_18px_40px_rgba(139,92,246,0.2)] transition-all duration-300 flex items-start gap-3.5 shadow-lg"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${f.iconBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                      {f.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{f.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: STATS ROW + ROUNDED SCENIC CTA BANNER */}
      <section className="bg-gradient-to-b from-[#080a16] to-[#050711] pb-20 pt-6 space-y-14">
        {/* 4 Stats */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { icon: Users, val: "1M+", label: "Registered Users" },
            { icon: ShieldCheck, val: "500K+", label: "Families Protected" },
            { icon: Car, val: "200K+", label: "Vehicles Secured" },
            { icon: Zap, val: "99.9%", label: "Platform Uptime" },
          ].map((st) => (
            <div key={st.label} className="group flex items-center justify-center gap-3 p-3 rounded-2xl border border-transparent hover:bg-white/[0.04] hover:border-violet-500/25 hover:-translate-y-1 transition-all duration-200 cursor-default">
              <st.icon className="w-7 h-7 text-violet-400 group-hover:scale-110 group-hover:text-violet-300 shrink-0 transition-all duration-200" />
              <div className="text-left">
                <p className="text-2xl font-bold text-white leading-none">{st.val}</p>
                <p className="text-xs text-slate-400 group-hover:text-slate-200 mt-1 transition-colors">{st.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Rounded Scenic CTA Banner */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden border border-white/15 hover:border-violet-400/40 hover:shadow-[0_24px_60px_rgba(139,92,246,0.2)] shadow-2xl py-14 px-6 sm:px-12 text-center transition-all duration-300">
            <img
              src={PUBLIC_IMAGES.heroFamily}
              alt="Ready to make safety part of your life"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-indigo-950/75 to-slate-950/85" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <h2 className="text-2xl sm:text-4xl font-bold text-white">
                Ready to Make Safety a Part of Your Life?
              </h2>
              <p className="text-sm sm:text-base text-slate-200">
                Join thousands of families who trust AegisPulse for their everyday safety.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/register"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 hover:-translate-y-0.5 hover:shadow-violet-500/40 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all duration-200"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  href="/pricing"
                  className="px-6 py-3 rounded-xl bg-white/90 hover:bg-white hover:-translate-y-0.5 text-slate-950 text-xs sm:text-sm font-semibold shadow-md transition-all duration-200"
                >
                  View Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

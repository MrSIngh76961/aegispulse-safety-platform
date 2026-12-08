"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Lock,
  MapPin,
  Play,
  Rocket,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sprout,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { PUBLIC_IMAGES } from "@/data/publicContent";

const coreValues = [
  {
    title: "Safety First",
    desc: "Every feature we build is designed to enhance real-world safety.",
    icon: ShieldCheck,
  },
  {
    title: "Privacy & Trust",
    desc: "Your data is protected, always.",
    icon: Lock,
  },
  {
    title: "People & Family",
    desc: "Built for individuals, families and communities.",
    icon: Users,
  },
  {
    title: "Innovation",
    desc: "Continuously evolving with new technology and smarter solutions.",
    icon: Rocket,
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      {/* SECTION 1 – HERO using full uncropped /images/about hero.png (2172x724) */}
      <section className="relative bg-[#070917] overflow-hidden border-b border-white/10">
        <img
          src="/images/about%20hero.png"
          alt="Family protected by AegisPulse"
          className="w-full h-auto block"
        />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#070917]/92 via-[#090c1f]/55 to-transparent pointer-events-none" />

        <div className="lg:absolute lg:inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-0 w-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-xl space-y-4"
            >
              <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/5 border border-white/15 hover:bg-white/12 hover:border-violet-400/50 hover:scale-[1.03] text-xs font-medium text-slate-200 backdrop-blur-md transition-all duration-200 cursor-default">
                About AegisPulse
              </div>

              <h1 className="text-2xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                A Safer World for
                <br />
                You,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400">
                  Your Family
                </span>
                <br />
                and What Matters Most.
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                We build human-centered safety technology that combines real-time location,
                intelligent alerts and instant emergency support to keep people, families and assets
                protected — anywhere, anytime.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#mission"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 hover:-translate-y-0.5 hover:shadow-violet-500/45 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all duration-200"
                >
                  Our Mission
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
                <Link
                  href="/how-it-works"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/12 hover:-translate-y-0.5 hover:border-white/35 border border-white/20 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all duration-200"
                >
                  <span className="w-5 h-5 rounded-full bg-white text-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </span>
                  Watch Our Story
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3">
                <div className="group flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                  <Users className="w-5 h-5 text-violet-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-base font-bold text-white leading-none">1M+</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">People Protected</p>
                  </div>
                </div>
                <div className="group flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                  <ShieldCheck className="w-5 h-5 text-violet-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-base font-bold text-white leading-none">200K+</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">Vehicles Secured</p>
                  </div>
                </div>
                <div className="group flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                  <Zap className="w-5 h-5 text-violet-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-base font-bold text-white leading-none">99.9%</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">Platform Uptime</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – OUR MISSION (Light Lavender/White) */}
      <section
        id="mission"
        className="bg-gradient-to-b from-[#f7f5ff] to-[#f1edff] text-slate-900 py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Layered City Tracking Visual (matching reference screenshot) */}
          <div className="lg:col-span-6 relative flex items-center justify-center px-4 sm:px-8">
            <div className="absolute -left-2 bottom-0 w-72 h-56 bg-violet-500/35 blur-3xl rounded-full pointer-events-none" />
            <div className="relative w-full max-w-[490px]">
              {/* Main City Tracking Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/40 aspect-[16/11] bg-[#0b1024]">
                <img
                  src={PUBLIC_IMAGES.cityNight}
                  alt="City tracking grid"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#070b1a]/65 via-[#0f172a]/20 to-violet-900/30" />

                {/* Concentric cyber radar rings + glowing coral/red location pin */}
                <div className="absolute left-[47%] top-[54%] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-36 h-20 rounded-[100%] border border-cyan-400/45 flex items-center justify-center">
                    <div className="w-20 h-11 rounded-[100%] border border-cyan-300/75 bg-cyan-400/15 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
                    </div>
                  </div>
                  <div className="absolute left-1/2 -top-5 -translate-x-1/2">
                    <div className="w-9 h-9 rounded-full bg-rose-500 border-2 border-white shadow-[0_0_20px_rgba(244,63,94,0.95)] flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-white fill-white/25" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Left Overlapping City Card (sits IN FRONT on left edge) */}
              <div className="hidden sm:block absolute -left-8 top-6 bottom-6 w-[43%] rounded-2xl overflow-hidden border border-white/35 shadow-2xl z-10 hover:scale-[1.03] hover:-translate-y-1 transition-all duration-300">
                <img
                  src={PUBLIC_IMAGES.cityNight}
                  alt="Urban skyline"
                  className="w-full h-full object-cover object-left"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d22]/45 via-transparent to-violet-500/15" />
              </div>

              {/* Right Overlapping Frosted Glass Stack (extends beyond right edge) */}
              <div className="sm:absolute sm:-right-6 sm:top-1/2 sm:-translate-y-1/2 mt-4 sm:mt-0 w-full sm:w-[48%] rounded-2xl bg-[#222742]/75 border border-white/30 hover:border-violet-300/60 backdrop-blur-2xl p-4 space-y-3 shadow-2xl text-white z-20 transition-all duration-300">
                <div className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/10 hover:translate-x-1 transition-all duration-200 cursor-default">
                  <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shrink-0 shadow-md">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-none">Track</p>
                    <p className="text-[11px] text-slate-200 mt-1">Stay connected</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/10 hover:translate-x-1 transition-all duration-200 cursor-default">
                  <div className="w-9 h-9 rounded-xl bg-rose-500 flex items-center justify-center shrink-0 shadow-md text-[10px] font-extrabold tracking-tight">
                    SOS
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-none">Protect</p>
                    <p className="text-[11px] text-slate-200 mt-1">Get instant help</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-white/10 hover:translate-x-1 transition-all duration-200 cursor-default">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0 shadow-md">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-none">Secure</p>
                    <p className="text-[11px] text-slate-200 mt-1">Prevent threats</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Mission Copy */}
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] leading-tight">
              Technology that
              <br />
              Puts People First
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our mission is to make personal safety simple, accessible and reliable for everyone.
              We leverage modern technology to deliver real-time protection, faster emergency
              response and greater peace of mind for individuals, families and organizations.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-3">
              <div className="group space-y-1.5 pr-3 border-r border-slate-300 hover:-translate-y-0.5 transition-transform duration-200 cursor-default">
                <Target className="w-5 h-5 text-violet-600 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-[#0f172a] group-hover:text-violet-700 transition-colors">People-Centric Approach</p>
              </div>
              <div className="group space-y-1.5 pr-3 border-r border-slate-300 hover:-translate-y-0.5 transition-transform duration-200 cursor-default">
                <Layers className="w-5 h-5 text-violet-600 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-[#0f172a] group-hover:text-violet-700 transition-colors">Reliable &amp; Scalable</p>
              </div>
              <div className="group space-y-1.5 hover:-translate-y-0.5 transition-transform duration-200 cursor-default">
                <Sprout className="w-5 h-5 text-violet-600 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-[#0f172a] group-hover:text-violet-700 transition-colors">Built for Real Life</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – OUR VISION (Full-width mountain sunset with person on right) */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <img
          src="/images/vision-mountain.jpg"
          alt="Person overlooking mountain sunset"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070a1c]/92 via-[#141030]/68 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">
              Our Vision
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              A More Secure, Connected
              <br />
              and Responsive World
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              We envision a world where safety is proactive, not reactive — where individuals and
              families feel confident, supported and in control, no matter where they are.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4 – CORE VALUES (Light Lavender) */}
      <section className="bg-[#f4f1ff] text-slate-900 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-6 space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
                Our Core Values
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a]">
                The Values That Guide Us
              </h2>
            </div>
            <div className="md:col-span-6 md:border-l md:border-slate-300 md:pl-6">
              <p className="text-sm text-slate-600">
                These principles shape our products, our decisions, and the experience we deliver
                to every user.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreValues.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="group rounded-2xl p-6 bg-white/90 border border-purple-200/70 shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-violet-400 transition-all duration-300 space-y-3 cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 group-hover:scale-110 group-hover:bg-violet-600 group-hover:text-white flex items-center justify-center transition-all duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0f172a] group-hover:text-violet-700 transition-colors">{v.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 – OUR TEAM (Dark Navy + Layered Photo & Code Inset) */}
      <section className="bg-gradient-to-b from-[#070917] to-[#090b1c] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Layered Team Photo Composition */}
          <div className="lg:col-span-6 relative pb-6 sm:pb-10">
            <div className="absolute -inset-3 bg-violet-600/15 blur-2xl rounded-3xl pointer-events-none" />
            <div className="group relative rounded-2xl overflow-hidden border border-white/15 hover:border-violet-400/45 shadow-2xl aspect-[16/10] w-[92%] transition-colors duration-300">
              <img
                src={PUBLIC_IMAGES.teamOffice}
                alt="AegisPulse engineering and safety team"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070917]/50 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-violet-500/80 group-hover:scale-110 group-hover:bg-violet-500 border border-white/40 backdrop-blur-md flex items-center justify-center shadow-2xl transition-all duration-300">
                  <Play className="w-5 h-5 text-white fill-current ml-0.5" />
                </span>
              </div>
            </div>

            {/* Overlapping Bottom-Right Code Laptop Inset */}
            <div className="hidden sm:block absolute right-0 bottom-0 w-52 h-36 rounded-2xl overflow-hidden border-2 border-[#070917] hover:border-violet-400/60 hover:scale-105 shadow-2xl transition-all duration-300">
              <img
                src="/images/team-code-inset.jpg"
                alt="Safety engineering workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Team Story */}
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              A Passionate Team
              <br />
              Solving Real Safety Challenges
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We are a team of technologists, product builders and safety experts united by a common
              goal — to create practical, reliable and impactful safety solutions for everyday life.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {[
                "Experienced Technology Team",
                "Continuous Innovation",
                "User-First Product Approach",
                "Real-World Impact",
              ].map((item) => (
                <div key={item} className="group flex items-center gap-2.5 text-sm text-slate-200 hover:text-white hover:translate-x-1.5 transition-all duration-200 cursor-default">
                  <CheckCircle2 className="w-4 h-4 text-violet-400 group-hover:scale-110 shrink-0 transition-transform duration-200" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – FINAL CTA (Large Rounded Mountain Road Banner with Light Center Overlay) */}
      <section className="bg-[#090b1c] pb-20 pt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden border border-white/15 hover:border-violet-400/50 hover:shadow-[0_24px_60px_rgba(139,92,246,0.22)] shadow-2xl py-14 sm:py-16 px-6 sm:px-12 text-center transition-all duration-300">
            <img
              src={PUBLIC_IMAGES.vehicleHighway}
              alt="Mountain road journey"
              className="absolute inset-0 w-full h-full object-cover object-left"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2e1e5b]/35 via-white/85 to-[#2e1e5b]/45" />
            <div className="relative z-10 max-w-xl mx-auto space-y-4">
              <h2 className="text-2xl sm:text-4xl font-bold text-[#0f172a]">
                Be a Part of a Safer Tomorrow
              </h2>
              <p className="text-sm sm:text-base text-slate-700 font-medium">
                Join thousands of users who trust AegisPulse for their everyday safety.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/register"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 hover:-translate-y-0.5 hover:shadow-violet-500/40 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all duration-200"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  href="/features"
                  className="px-6 py-3 rounded-xl bg-white/95 hover:bg-white hover:-translate-y-0.5 border border-slate-300 text-[#0f172a] text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm"
                >
                  Explore Features
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

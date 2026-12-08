"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Car, CheckCircle2, Cpu, HeartPulse, Layers, MapPin, Play, ShieldCheck, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { PublicShell } from "@/components/public/PublicShell";
import { PUBLIC_IMAGES } from "@/data/publicContent";

export default function SolutionsPage() {
  return (
    <PublicShell>
      {/* 1. Hero using full uncropped /images/solutions hero.png (2172x724) */}
      <section className="relative bg-[#060913] overflow-hidden border-b border-white/10">
        <img
          src="/images/solutions%20hero.png"
          alt="AegisPulse safety solutions"
          className="w-full h-auto block"
        />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#060913]/90 via-[#090d22]/55 to-transparent pointer-events-none" />

        <div className="lg:absolute lg:inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-0 w-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-xl space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/15 border border-violet-400/35 hover:bg-violet-500/25 hover:border-violet-300/60 hover:scale-[1.03] text-xs font-medium text-violet-200 backdrop-blur-md transition-all duration-200 cursor-default">
                <Layers className="w-3.5 h-3.5 text-violet-300" />
                Our Solutions
              </div>

              <h1 className="text-2xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                Purpose-Built Protection for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-300 to-fuchsia-300">
                  Households, Vehicles & Fleets.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
                Whether protecting school-going children, parked cars, solo commuters, or enterprise
                teams — AegisPulse adapts seamlessly to every real-world routine.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#families"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 hover:-translate-y-0.5 hover:shadow-violet-500/45 text-xs sm:text-sm font-semibold text-white shadow-xl shadow-violet-600/30 transition-all duration-200"
                >
                  Explore All Solutions
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
                <Link
                  href="/portal/dashboard"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl bg-white/8 hover:bg-white/15 hover:-translate-y-0.5 hover:border-white/35 border border-white/20 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all duration-200"
                >
                  <span className="w-5 h-5 rounded-full bg-white text-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </span>
                  Watch Demo
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all duration-200 cursor-default">
                  <ShieldCheck className="w-4 h-4 text-violet-400" />
                  Personal & Family Safety
                </span>
                <span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all duration-200 cursor-default">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  Vehicle & Fleet Tracking
                </span>
                <span className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-0.5 transition-all duration-200 cursor-default">
                  <Zap className="w-4 h-4 text-fuchsia-400" />
                  Instant Emergency Support
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Families (Light) */}
      <section id="families" className="bg-slate-50 text-slate-900 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 uppercase">
              <Users className="w-4 h-4" /> For Families & Parents
            </span>
            <h2 className="text-3xl font-bold text-slate-900">
              Peace of Mind From School Gates to Late-Night Rides.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Monitor live commutes, set automatic arrival alerts for school and home, and receive
              low-battery warnings before a family member’s device goes offline.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2 hover:translate-x-1 transition-transform duration-200 cursor-default"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Safe-Zone Geofences</li>
              <li className="flex items-center gap-2 hover:translate-x-1 transition-transform duration-200 cursor-default"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Shared Medical IDs</li>
            </ul>
            <Link href="/features/family-safety" className="group inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
              Explore Family Safety <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
          <div className="lg:col-span-6 overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <img src={PUBLIC_IMAGES.familyHome} alt="Family safety" className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>

      {/* 3. Vehicle Owners (Dark) */}
      <section id="vehicles" className="bg-[#080d1a] py-16 lg:py-24 border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 overflow-hidden rounded-2xl border border-white/10 hover:border-cyan-400/40 transition-colors duration-300">
            <img src={PUBLIC_IMAGES.qrScan} alt="Vehicle QR scan" className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 uppercase">
              <Car className="w-4 h-4" /> For Vehicle Owners
            </span>
            <h2 className="text-3xl font-bold text-white">
              Smart Vehicle QR & Crash Telemetry.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Let anyone contact you anonymously if your vehicle is blocking a driveway or lights
              are left on—without ever printing your personal phone number on the windshield.
            </p>
            <Link href="/features/vehicle-safety" className="group inline-flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
              Explore Vehicle Safety <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Commuters & Seniors (Full-Width Photo) */}
      <section id="commuters" className="relative py-24 overflow-hidden">
        <img src={PUBLIC_IMAGES.commuterMetro} alt="Solo commuter" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#060913]/82" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <HeartPulse className="w-8 h-8 text-rose-400 mx-auto hover:scale-125 transition-transform duration-300" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            For Solo Commuters & Senior Citizens
          </h2>
          <p className="text-base text-slate-200">
            Discreet Dummy Calls, one-tap SOS escalation, and scannable Medical ID cards built for
            daily independence.
          </p>
          <Link href="/features/dummy-call" className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 hover:-translate-y-0.5 hover:shadow-xl text-slate-950 text-xs font-semibold transition-all duration-200">
            Explore Dummy Call & SOS <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </section>

      {/* 5. Enterprise & Fleet */}
      <section id="enterprise" className="bg-[#060913] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400 uppercase">
              <Cpu className="w-4 h-4" /> For Enterprise & Fleets
            </span>
            <h2 className="text-3xl font-bold text-white">
              Centralized Dispatch, RBAC & Audit Compliance.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Equip operations teams with a dedicated 20-screen Admin Console for real-time SOS
              triage, fleet journey auditing, QR batch issuance, and role-based governance.
            </p>
            <Link href="/admin/login" className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/35 text-xs font-semibold text-white transition-all duration-200">
              Open Admin Console <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
          <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10 hover:border-violet-400/45 transition-colors duration-300">
            <img src={PUBLIC_IMAGES.teamOffice} alt="Enterprise ops team" className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

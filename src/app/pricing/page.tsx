"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { PUBLIC_IMAGES } from "@/data/publicContent";
import { subscriptionPlans } from "@/data/mockData";

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <PublicShell>
      {/* 1. Hero */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden border-b border-white/10">
        <img
          src={PUBLIC_IMAGES.highwaySpeed}
          alt="Protection plans"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060913]/95 via-[#060913]/82 to-[#0f172a]/55" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full text-center space-y-4">
          <Badge variant="violet" className="mx-auto">
            Plans & Pricing
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">
            Transparent Protection for Every Household
          </h1>
          <p className="text-base text-slate-200 max-w-xl mx-auto">
            Start free or upgrade for unlimited geofences, masked vehicle QR tags, and AI Dashcam
            vaults.
          </p>
        </div>
      </section>

      {/* 2. Pricing Cards */}
      <section className="bg-[#080d1a] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex justify-center">
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border border-white/10">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                  !annual ? "bg-blue-600 text-white" : "text-slate-400"
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold ${
                  annual ? "bg-blue-600 text-white" : "text-slate-400"
                }`}
              >
                Annual Billing (Save 18%)
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subscriptionPlans.map((plan) => {
              const price = annual ? plan.annualPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-6 flex flex-col justify-between border ${
                    plan.highlighted
                      ? "bg-gradient-to-b from-blue-950/60 to-[#0d1424] border-blue-500/45 shadow-xl"
                      : "surface-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">{plan.name}</h2>
                      {plan.highlighted && <Badge variant="info">Popular</Badge>}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-white">${price}</span>
                      <span className="text-xs text-slate-400">/{annual ? "year" : "month"}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Up to {plan.maxMembers} members • {plan.maxQRTags} QR tags
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/register"
                    className={`mt-6 w-full py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
                      plan.highlighted
                        ? "bg-blue-600 hover:bg-blue-500 text-white"
                        : "bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    Choose {plan.name}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Light Surface Guarantee */}
      <section className="bg-slate-50 text-slate-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Need Custom Enterprise Fleet Deployment?
          </h2>
          <p className="text-sm text-slate-600">
            Talk to our team for volume QR decals, dedicated dispatch bridges, and API webhooks.
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white"
          >
            Contact Enterprise Sales
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}

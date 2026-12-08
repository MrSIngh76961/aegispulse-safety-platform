"use client";

import React, { useState } from "react";
import { CheckCircle2, CreditCard } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { subscriptionPlans } from "@/data/mockData";

export default function SubscriptionPlansPage() {
  const { userProfile, updateUserProfile, showToast } = useDemo();
  const [annual, setAnnual] = useState(true);

  const handleSelect = (planName: typeof userProfile.plan) => {
    updateUserProfile({ plan: planName });
    showToast(
      `Plan Switched to ${planName} (Demo)`,
      "Simulated subscription updated locally. No real charge was made.",
      "success"
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Subscription Plans</h1>
          <p className="text-sm text-slate-400 mt-1">
            Active plan: <span className="text-cyan-300 font-semibold">{userProfile.plan}</span>{" "}
            (Simulated billing — no payment gateway connected).
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border border-white/10">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
              !annual ? "bg-blue-600 text-white" : "text-slate-400"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
              annual ? "bg-blue-600 text-white" : "text-slate-400"
            }`}
          >
            Annual (Save 18%)
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {subscriptionPlans.map((plan) => {
          const isCurrent = userProfile.plan === plan.name;
          const price = annual ? plan.annualPrice : plan.monthlyPrice;
          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-6 flex flex-col justify-between border ${
                isCurrent
                  ? "bg-gradient-to-b from-blue-950/60 to-[#0d1424] border-blue-500/50 shadow-xl"
                  : "surface-card"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">{plan.name}</h3>
                  {isCurrent && <Badge variant="safe">Current</Badge>}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">${price}</span>
                  <span className="text-xs text-slate-400">/{annual ? "year" : "month"}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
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

              <button
                type="button"
                disabled={isCurrent}
                onClick={() => handleSelect(plan.name)}
                className={`mt-6 w-full py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                  isCurrent
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default"
                    : "bg-blue-600 hover:bg-blue-500 text-white"
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" />
                {isCurrent ? "Active Plan" : `Switch to ${plan.name} (Demo)`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

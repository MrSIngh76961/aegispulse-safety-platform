"use client";

import React, { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { PUBLIC_IMAGES } from "@/data/publicContent";

const faqItems = [
  {
    cat: "Platform",
    q: "What is live in Phase 1 vs planned for Phase 2 mobile apps?",
    a: "Phase 1 provides the complete interactive Web Platform (Public Website, 16-page Customer Portal, and 20-page Admin Console) using simulated demo data. Phase 2 introduces native iOS & Android apps with background GPS, hardware crash sensors, SIM-ejection detection, and AI Dashcam streaming.",
  },
  {
    cat: "QR Safety",
    q: "Does scanning a Vehicle QR expose my phone number?",
    a: "No. Callers and Lost & Found messengers connect through an anonymized privacy relay so your personal mobile number is never displayed.",
  },
  {
    cat: "SOS & Tracking",
    q: "How does multi-channel SOS escalation work?",
    a: "When an SOS or Crash trigger occurs, Tier-1 contacts are notified immediately via Push, WhatsApp, SMS, and automated IVR voice calls, followed by Tier-2 and Tier-3 if unacknowledged.",
  },
  {
    cat: "Privacy",
    q: "Can family members pause live location sharing?",
    a: "Yes. Every member has an individual location-sharing toggle inside the Customer Portal and Dashboard.",
  },
  {
    cat: "Billing",
    q: "Can I switch subscription plans anytime?",
    a: "Yes, you can switch between Free, Guardian, Family Pro, and Enterprise tiers anytime in the Customer Portal.",
  },
];

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const visible = faqItems.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <PublicShell>
      <section className="relative min-h-[45vh] flex items-center overflow-hidden border-b border-white/10">
        <img
          src={PUBLIC_IMAGES.familyHome}
          alt="FAQ"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#060913]/85" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16 w-full text-center space-y-4">
          <Badge variant="info" className="mx-auto">
            Help Center
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">Frequently Asked Questions</h1>
          <div className="relative max-w-md mx-auto pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 mt-1" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/90 border border-white/15 text-sm text-white"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#080d1a] py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-3">
          {visible.map((item, idx) => (
            <div key={item.q} className="surface-card rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase text-cyan-400 block">
                    {item.cat}
                  </span>
                  <span className="text-sm font-semibold text-white">{item.q}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    openIdx === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-4 pt-2 border-t border-white/6 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}

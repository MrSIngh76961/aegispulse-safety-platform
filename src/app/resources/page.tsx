"use client";

import React, { useState } from "react";
import { BookOpen, Clock } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { PUBLIC_IMAGES } from "@/data/publicContent";

const articles = [
  {
    id: "art-1",
    category: "Privacy & QR",
    title: "Why Printing Your Phone Number on Your Car Windshield Is Risky",
    readTime: "4 min read",
    image: PUBLIC_IMAGES.qrScan,
    excerpt:
      "How privacy-masked Vehicle QR tags replace exposed phone numbers with instant, anonymous alerts.",
    body: "Leaving your mobile number on a dashboard exposes you to spam, scraping, and harassment. With AegisPulse Smart QR tags, neighbors or parking attendants can scan and trigger a masked call or WhatsApp relay without ever seeing your real number.",
  },
  {
    id: "art-2",
    category: "Family Safety",
    title: "Designing Calm Geofences for School Runs and Senior Care",
    readTime: "5 min read",
    image: PUBLIC_IMAGES.heroFamily,
    excerpt:
      "Replace repetitive check-in calls with automated Safe-Zone arrival alerts and low-battery warnings.",
    body: "Effective family safety reduces anxiety without micromanagement. By setting clear Safe-Zones around schools, workplaces, and homes, guardians receive automatic confirmation only when transitions occur.",
  },
  {
    id: "art-3",
    category: "Emergency Response",
    title: "Multi-Channel SOS Escalation: Why Push Notifications Alone Fail",
    readTime: "6 min read",
    image: PUBLIC_IMAGES.emergencySos,
    excerpt:
      "Combining Push, WhatsApp, SMS, and automated IVR voice calls ensures critical alerts break through.",
    body: "Phones on Do-Not-Disturb or weak mobile data often miss standard push alerts. AegisPulse escalates critical SOS events across WhatsApp, SMS, and automated IVR calls across Priority Tiers 1, 2, and 3.",
  },
];

export default function ResourcesPage() {
  const [selected, setSelected] = useState<(typeof articles)[0] | null>(null);

  return (
    <PublicShell>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden border-b border-white/10">
        <img
          src={PUBLIC_IMAGES.cityNight}
          alt="Safety resources"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#060913]/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 w-full">
          <Badge variant="violet" className="mb-3">
            Blog & Resources
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">
            Safety Guides & Product Briefings
          </h1>
          <p className="text-base text-slate-300 mt-2 max-w-xl">
            Insights on personal security, privacy-first QR systems, and modern family protection.
          </p>
        </div>
      </section>

      <section className="bg-[#080d1a] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-6">
          {articles.map((a) => (
            <article
              key={a.id}
              onClick={() => setSelected(a)}
              className="group cursor-pointer surface-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1.5 hover:border-violet-400/50 hover:shadow-[0_20px_50px_rgba(139,92,246,0.2)] transition-all duration-300"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={a.image}
                  alt={a.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3 group-hover:bg-white transition-colors duration-300">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-cyan-400 group-hover:text-violet-600 font-semibold transition-colors duration-200">
                    <span>{a.category}</span>
                    <span className="inline-flex items-center gap-1 text-slate-400 group-hover:text-slate-500 font-normal transition-colors duration-200">
                      <Clock className="w-3 h-3" /> {a.readTime}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-white mt-2 group-hover:text-slate-900 transition-colors duration-200">
                    {a.title}
                  </h2>
                  <p className="text-xs text-slate-400 group-hover:text-slate-600 mt-1.5 leading-relaxed transition-colors duration-200">{a.excerpt}</p>
                </div>
                <span className="text-xs font-semibold text-blue-400 group-hover:text-blue-600 inline-flex items-center gap-1 transition-colors duration-200">
                  <BookOpen className="w-3.5 h-3.5" /> Read Article
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        subtitle={selected ? `${selected.category} • ${selected.readTime}` : ""}
        maxWidth="lg"
      >
        {selected && (
          <div className="space-y-4">
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full h-56 object-cover rounded-xl"
            />
            <p className="text-sm text-slate-300 leading-relaxed">{selected.body}</p>
          </div>
        )}
      </Modal>
    </PublicShell>
  );
}

"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Search, Send } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

const faqs = [
  {
    q: "How does Masked QR Calling protect my phone number?",
    a: "When someone scans your Vehicle or Personal QR tag, AegisPulse routes the call or WhatsApp relay through an anonymized bridge so neither party sees the other's personal number.",
  },
  {
    q: "Is real GPS or SOS dispatch active in this prototype?",
    a: "No. This Phase 1 deliverable is a frontend-only interactive prototype using simulated telemetry and local state.",
  },
  {
    q: "How does SIM Removal Anti-Theft work?",
    a: "In the production mobile app, unauthorized SIM ejection locks the device, captures a silent front-camera photo, and alerts your Tier-1 emergency contacts.",
  },
];

export default function SupportPage() {
  const { showToast } = useDemo();
  const [query, setQuery] = useState("");
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !details.trim()) return;
    setSubject("");
    setDetails("");
    showToast("Demo Ticket Logged", "Support inquiry recorded in prototype UI.", "success");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Help & Support</h1>
        <p className="text-sm text-slate-400 mt-1">
          Search safety guides or submit a simulated support request.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search knowledge base..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs text-white"
            />
          </div>

          <div className="space-y-3">
            {filteredFaqs.map((f, idx) => (
              <div key={f.q} className="surface-card rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-medium text-white"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-400 shrink-0" />
                    {f.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      openIdx === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIdx === idx && (
                  <div className="px-5 pb-4 text-xs text-slate-400 leading-relaxed border-t border-white/6 pt-3">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-5 surface-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Submit Support Ticket (Demo)</h2>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Subject</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., QR sticker replacement inquiry"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Description</label>
            <textarea
              rows={4}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Describe how our team can help..."
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-xs text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white inline-flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            Submit Demo Ticket
          </button>
        </form>
      </div>
    </div>
  );
}

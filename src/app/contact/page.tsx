"use client";

import React, { useState } from "react";
import { Mail, MapPin, PhoneCall, Send } from "lucide-react";
import { PublicShell } from "@/components/public/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { useDemo } from "@/context/DemoContext";
import { PUBLIC_IMAGES } from "@/data/publicContent";

export default function ContactPage() {
  const { showToast } = useDemo();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Inquiry");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !message.trim()) return;
    setName("");
    setEmail("");
    setMessage("");
    showToast(
      "Inquiry Submitted (Demo)",
      "Your message was logged in the frontend prototype.",
      "success"
    );
  };

  return (
    <PublicShell>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden border-b border-white/10">
        <img
          src={PUBLIC_IMAGES.teamOffice}
          alt="Contact AegisPulse"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#060913]/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 w-full">
          <Badge variant="info" className="mb-3">
            Contact Us
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold text-white">Get in Touch</h1>
          <p className="text-base text-slate-300 mt-2 max-w-xl">
            Questions about family plans, smart QR hardware, or enterprise fleet deployments? Our
            team is ready to help.
          </p>
        </div>
      </section>

      <section className="bg-[#080d1a] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-white">Direct Channels</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-400" />
                  hello@aegispulse.demo
                </p>
                <p className="flex items-center gap-3">
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  +91 80 4112 9000 (Demo)
                </p>
                <p className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-violet-400" />
                  Indiranagar 100ft Rd, Bengaluru
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="text-lg font-semibold text-white">Send a Message (Demo)</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Topic</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              >
                <option>General Inquiry</option>
                <option>Enterprise Fleet Deployment</option>
                <option>QR Tag & Hardware Orders</option>
                <option>Support & Billing</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Message</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
            >
              <Send className="w-4 h-4" />
              Send Inquiry
            </button>
          </form>
        </div>
      </section>
    </PublicShell>
  );
}

"use client";

import React, { useState } from "react";
import { Save, Sliders } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function AdminSystemConfigPage() {
  const { showToast, addAuditLog } = useDemo();
  const [sosEscalationSec, setSosEscalationSec] = useState("15");
  const [simCaptureDelaySec, setSimCaptureDelaySec] = useState("2");
  const [flags, setFlags] = useState({
    aiDashcam: true,
    maskedCalling: true,
    whatsappRelay: true,
    crashDetection: true,
    dummyCalls: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addAuditLog({
      actor: "Vikramaditya Sen",
      role: "Super Admin",
      action: "Updated System Configuration",
      module: "Config",
      severity: "Warning",
      ipAddress: "10.24.11.09",
      details: `SOS escalation=${sosEscalationSec}s, SIM delay=${simCaptureDelaySec}s`,
    });
    showToast("Configuration Saved (Demo)", "Global module flags updated.", "success");
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold text-white">System Configuration</h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage platform feature flags, SOS escalation timers, and gateway settings.
        </p>
      </div>

      <form onSubmit={handleSave} className="surface-card rounded-2xl p-6 space-y-5">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <Sliders className="w-4 h-4 text-violet-400" />
          Module Thresholds & Flags
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              SOS IVR Escalation Delay (sec)
            </label>
            <input
              type="number"
              value={sosEscalationSec}
              onChange={(e) => setSosEscalationSec(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Anti-Theft SIM Capture Delay (sec)
            </label>
            <input
              type="number"
              value={simCaptureDelaySec}
              onChange={(e) => setSimCaptureDelaySec(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-white/8">
          {(
            [
              ["aiDashcam", "AI Dashcam Cloud Ingestion"],
              ["maskedCalling", "QR Masked Voice Calling"],
              ["whatsappRelay", "WhatsApp Business Notification Relay"],
              ["crashDetection", "Automated High-G Crash Detection"],
              ["dummyCalls", "Scheduled Dummy Call Generator"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-white/6 cursor-pointer"
            >
              <span className="text-xs font-medium text-slate-200">{label}</span>
              <input
                type="checkbox"
                checked={flags[key]}
                onChange={(e) => setFlags((prev) => ({ ...prev, [key]: e.target.checked }))}
                className="w-4 h-4 accent-violet-500"
              />
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
        >
          <Save className="w-4 h-4" />
          Apply Configuration (Demo)
        </button>
      </form>
    </div>
  );
}

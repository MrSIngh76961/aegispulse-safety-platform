"use client";

import React, { useState } from "react";
import { RotateCcw, Save, Settings } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function SettingsPage() {
  const { showToast, resetDemoState } = useDemo();
  const [crashSensitivity, setCrashSensitivity] = useState("High");
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [ivrEscalation, setIvrEscalation] = useState(true);
  const [dummyCallDelay, setDummyCallDelay] = useState("15 seconds");
  const [preciseGps, setPreciseGps] = useState(true);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold text-white">Safety & Privacy Settings</h1>
        <p className="text-sm text-slate-400 mt-1">
          Configure crash detection thresholds, communication channels, and local demo storage.
        </p>
      </div>

      <div className="surface-card rounded-2xl p-6 space-y-5">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <Settings className="w-4 h-4 text-blue-400" />
          Detection & Alert Preferences
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Crash Detection Sensitivity
            </label>
            <select
              value={crashSensitivity}
              onChange={(e) => setCrashSensitivity(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            >
              <option>Standard</option>
              <option>High</option>
              <option>Maximum (Two-Wheeler)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Dummy Call Timer Preset
            </label>
            <select
              value={dummyCallDelay}
              onChange={(e) => setDummyCallDelay(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            >
              <option>Immediate (5 seconds)</option>
              <option>15 seconds</option>
              <option>1 minute</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/8">
          {[
            {
              label: "WhatsApp SOS & Geofence Alerts",
              val: whatsappAlerts,
              set: setWhatsappAlerts,
            },
            {
              label: "Automated IVR Voice Call Escalation",
              val: ivrEscalation,
              set: setIvrEscalation,
            },
            {
              label: "High-Precision GPS Telemetry Sharing",
              val: preciseGps,
              set: setPreciseGps,
            },
          ].map((item) => (
            <label
              key={item.label}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-white/6 cursor-pointer"
            >
              <span className="text-xs font-medium text-slate-200">{item.label}</span>
              <input
                type="checkbox"
                checked={item.val}
                onChange={(e) => item.set(e.target.checked)}
                className="w-4 h-4 accent-blue-500"
              />
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() =>
              showToast("Settings Saved (Demo)", "Preferences stored locally.", "success")
            }
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
          >
            <Save className="w-4 h-4" />
            Save Preferences
          </button>

          <button
            type="button"
            onClick={resetDemoState}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All Demo Data
          </button>
        </div>
      </div>
    </div>
  );
}

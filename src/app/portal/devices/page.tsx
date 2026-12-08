"use client";

import React from "react";
import {
  Battery,
  Camera,
  Lock,
  PhoneIncoming,
  ShieldAlert,
  Smartphone,
  Zap,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function DevicesPage() {
  const { devices, setDevices, showToast, pushDemoNotification } = useDemo();

  const toggleAntiTheft = (id: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, antiTheftLock: !d.antiTheftLock } : d))
    );
    showToast("Anti-Theft Lock Toggled", "Device protection updated locally.", "info");
  };

  const simulateTamper = (deviceName: string) => {
    pushDemoNotification({
      title: `SIM Tamper Drill — ${deviceName}`,
      message: "Simulated SIM ejection & silent front-camera intruder capture logged.",
      category: "Anti-Theft",
      channel: "Push",
    });
    showToast(
      "Anti-Theft Simulation Triggered",
      `Simulated intruder capture & SIM alert for ${deviceName}.`,
      "warning"
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Devices & Anti-Theft</h1>
          <p className="text-sm text-slate-400 mt-1">
            SIM removal protection, intruder capture, dummy calls, and flash alerts (Demo).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              showToast(
                "Dummy Call Scheduled (Demo)",
                "Simulated incoming call from 'Mom' will ring in 10 seconds.",
                "info"
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600/20 border border-violet-500/35 text-violet-200 hover:bg-violet-600/30 text-xs font-semibold"
          >
            <PhoneIncoming className="w-3.5 h-3.5" />
            Trigger Dummy Call
          </button>
          <button
            type="button"
            onClick={() =>
              showToast(
                "Flash Alert Armed (Demo)",
                "Strobe & siren flash test simulated on primary smartphone.",
                "warning"
              )
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-200 hover:bg-amber-500/25 text-xs font-semibold"
          >
            <Zap className="w-3.5 h-3.5" />
            Test Flash Alert
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {devices.map((d) => (
          <div key={d.id} className="surface-card rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/12 border border-cyan-500/25 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{d.name}</h3>
                  <p className="text-xs text-slate-400">
                    {d.category} • {d.osOrFirmware}
                  </p>
                </div>
              </div>
              <Badge variant={d.status === "Online" ? "safe" : "offline"} dot>
                {d.status}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/65 border border-white/6">
                <span className="text-slate-400 block text-[11px]">Battery</span>
                <span className="font-mono text-white font-semibold inline-flex items-center gap-1 mt-0.5">
                  <Battery className="w-3.5 h-3.5 text-emerald-400" />
                  {d.battery}%
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/65 border border-white/6">
                <span className="text-slate-400 block text-[11px]">SIM Guard</span>
                <span className="font-semibold text-emerald-300 mt-0.5 block">
                  {d.simProtection}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/65 border border-white/6">
                <span className="text-slate-400 block text-[11px]">Signal</span>
                <span className="font-semibold text-cyan-300 mt-0.5 block">
                  {d.signalStrength}
                </span>
              </div>
            </div>

            <p className="text-[11px] font-mono text-slate-500">
              Serial: {d.imeiOrSerial} • Owner: {d.ownerName}
            </p>

            <div className="pt-3 border-t border-white/8 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleAntiTheft(d.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  d.antiTheftLock
                    ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                    : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                Anti-Theft Lock: {d.antiTheftLock ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => simulateTamper(d.name)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 text-xs font-medium"
              >
                <Camera className="w-3.5 h-3.5" />
                Simulate Tamper
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="surface-card rounded-2xl p-5 flex items-start gap-3 text-xs text-slate-300">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-white">Anti-Theft Intruder Capture (Demo Concept)</p>
          <p className="text-slate-400 mt-1">
            In production, failed unlock attempts or unauthorized SIM tray removal trigger silent
            front-camera capture and upload coordinates to your family vault.
          </p>
        </div>
      </div>
    </div>
  );
}

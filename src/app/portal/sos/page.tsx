"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Mic,
  PhoneCall,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Video,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function SosEmergencyPage() {
  const {
    emergencyContacts,
    sosIncidents,
    activeCustomerSosId,
    triggerDemoSOS,
    resolveDemoSOS,
    userProfile,
  } = useDemo();

  const [triggerType, setTriggerType] = useState<
    "Manual SOS" | "Crash Detection" | "SIM Removal"
  >("Manual SOS");

  const activeIncident = sosIncidents.find((s) => s.id === activeCustomerSosId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-white">SOS Emergency Center</h1>
            <Badge variant={activeCustomerSosId ? "sos" : "safe"} dot>
              {activeCustomerSosId ? "DEMO SOS ACTIVE" : "STANDBY (DEMO)"}
            </Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Simulated emergency trigger & response workflow. No real emergency services or SMS/IVR
            are contacted.
          </p>
        </div>
      </div>

      {/* Main SOS Trigger & Status */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl p-6 sm:p-8 bg-gradient-to-b from-rose-950/50 via-[#13111c] to-[#0d1424] border border-rose-500/30 flex flex-col items-center text-center justify-between gap-6">
          <div className="space-y-2">
            <Badge variant="caution" className="font-mono text-[10px]">
              DEMO SIMULATION ONLY
            </Badge>
            <h2 className="text-lg font-semibold text-white">
              {activeIncident ? `Emergency Active: ${activeIncident.id}` : "One-Tap Demo SOS"}
            </h2>
            <p className="text-xs text-slate-300 max-w-xs mx-auto">
              {activeIncident
                ? "Simulated live GPS, 15s audio/video buffer, and contact notifications are active."
                : "Select a simulated trigger mode and press SOS to test the emergency workflow."}
            </p>
          </div>

          {!activeIncident && (
            <div className="flex flex-wrap justify-center gap-2">
              {(["Manual SOS", "Crash Detection", "SIM Removal"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTriggerType(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    triggerType === mode
                      ? "bg-rose-600/25 border-rose-400 text-rose-200"
                      : "bg-slate-950/60 border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              activeIncident
                ? resolveDemoSOS(activeIncident.id, "Resolved")
                : triggerDemoSOS(triggerType)
            }
            className={`w-40 h-40 rounded-full border-4 flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 ${
              activeIncident
                ? "bg-emerald-600/25 border-emerald-400 text-emerald-100 shadow-2xl shadow-emerald-600/25"
                : "bg-rose-600/30 border-rose-400 text-white animate-sos-pulse hover:bg-rose-600/45 shadow-2xl shadow-rose-600/30"
            }`}
          >
            {activeIncident ? (
              <>
                <ShieldCheck className="w-10 h-10" />
                <span className="text-sm font-bold tracking-wider">MARK SAFE</span>
              </>
            ) : (
              <>
                <ShieldAlert className="w-10 h-10" />
                <span className="text-base font-bold tracking-wider">TRIGGER SOS</span>
              </>
            )}
          </button>

          {activeIncident && (
            <div className="flex items-center gap-3 w-full">
              <button
                type="button"
                onClick={() => resolveDemoSOS(activeIncident.id, "Resolved")}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors"
              >
                Resolve Incident
              </button>
              <button
                type="button"
                onClick={() => resolveDemoSOS(activeIncident.id, "Cancelled")}
                className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 transition-colors"
              >
                False Alarm (Cancel)
              </button>
            </div>
          )}
        </div>

        {/* Live Sharing Status + Activity Timeline */}
        <div className="lg:col-span-7 space-y-6">
          <div className="surface-card rounded-2xl p-5 grid sm:grid-cols-3 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/6 space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Radio className="w-4 h-4 text-cyan-400" />
                Location Stream
              </div>
              <p className="text-sm font-semibold text-white">
                {activeIncident || userProfile.locationSharing ? "Broadcasting (Demo)" : "Standby"}
              </p>
              <p className="text-[11px] font-mono text-slate-500">12.9784° N, 77.6408° E</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/6 space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Mic className="w-4 h-4 text-amber-400" />
                Audio / Video Buffer
              </div>
              <p className="text-sm font-semibold text-white">
                {activeIncident ? "Recording 15s Loop" : "Armed on SOS"}
              </p>
              <p className="text-[11px] text-slate-500">Encrypted local demo</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/6 space-y-1">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Video className="w-4 h-4 text-violet-400" />
                Dispatch Bridge
              </div>
              <p className="text-sm font-semibold text-white">
                {activeIncident ? `${emergencyContacts.length} Notified` : "Ready"}
              </p>
              <p className="text-[11px] text-slate-500">WhatsApp • SMS • IVR</p>
            </div>
          </div>

          {/* Emergency Activity Timeline */}
          <div className="surface-card rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              Simulated Emergency Response Timeline
            </h3>
            <div className="space-y-3 border-l-2 border-white/10 pl-4 ml-2">
              {[
                {
                  title: "SOS Trigger & Coordinate Lock",
                  desc: activeIncident
                    ? `Triggered via ${activeIncident.triggerType} at ${activeIncident.location}`
                    : "Ready to lock GPS coordinates within 1.5s of trigger",
                  done: !!activeIncident,
                },
                {
                  title: "Omnichannel Contact Escalation",
                  desc: `WhatsApp, SMS & IVR alerts queued for ${emergencyContacts.length} contacts`,
                  done: !!activeIncident,
                },
                {
                  title: "Evidence Capture (Audio & Front Cam)",
                  desc: "Simulated 15-second encrypted buffer attached to incident log",
                  done: !!activeIncident,
                },
              ].map((step) => (
                <div key={step.title} className="relative">
                  <span
                    className={`absolute -left-[23px] top-1 w-3 h-3 rounded-full border-2 ${
                      step.done
                        ? "bg-rose-500 border-rose-200"
                        : "bg-slate-800 border-slate-500"
                    }`}
                  />
                  <p className="text-xs font-semibold text-white">{step.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact Cards */}
      <div className="surface-card rounded-2xl p-5 space-y-4">
        <h3 className="text-base font-semibold text-white flex items-center gap-2">
          <PhoneCall className="w-4 h-4 text-emerald-400" />
          Notified Emergency Contacts ({emergencyContacts.length})
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {emergencyContacts.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-xl bg-slate-950/65 border border-white/8 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{c.name}</span>
                <Badge variant={c.priority === 1 ? "sos" : "info"}>Tier {c.priority}</Badge>
              </div>
              <p className="text-xs text-slate-400">
                {c.relation} • {c.phone}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {c.channels.whatsapp && <Badge variant="safe">WhatsApp</Badge>}
                {c.channels.sms && <Badge variant="info">SMS</Badge>}
                {c.channels.ivr && <Badge variant="violet">IVR</Badge>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency History */}
      <div className="surface-card rounded-2xl p-5 space-y-4">
        <h3 className="text-base font-semibold text-white">Emergency History (Demo)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400">
                <th className="py-2.5 px-3">Incident ID</th>
                <th className="py-2.5 px-3">Trigger</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3">Time</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {sosIncidents.map((s) => (
                <tr key={s.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 px-3 font-mono text-white">{s.id}</td>
                  <td className="py-3 px-3 text-slate-300">{s.triggerType}</td>
                  <td className="py-3 px-3 text-slate-400">{s.location}</td>
                  <td className="py-3 px-3 text-slate-400">{s.triggeredAt}</td>
                  <td className="py-3 px-3">
                    <Badge
                      variant={
                        s.status === "Resolved"
                          ? "safe"
                          : s.status === "Cancelled"
                            ? "offline"
                            : "sos"
                      }
                    >
                      {s.status === "Resolved" && <CheckCircle2 className="w-3 h-3" />}
                      {s.status === "Active" && <AlertTriangle className="w-3 h-3" />}
                      {s.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

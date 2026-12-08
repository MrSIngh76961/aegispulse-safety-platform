"use client";

import React, { useState } from "react";
import { Activity, MapPin, QrCode, ShieldAlert, Smartphone } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function SafetyActivityPage() {
  const { sosIncidents, qrScanLogs, journeys, notifications } = useDemo();
  const [filter, setFilter] = useState<"ALL" | "SOS" | "GPS" | "QR" | "DEVICE">("ALL");

  const events = [
    ...sosIncidents.map((s) => ({
      id: `act-${s.id}`,
      type: "SOS" as const,
      title: `${s.triggerType} (${s.id})`,
      desc: `${s.location} — Status: ${s.status}`,
      time: s.triggeredAt,
      icon: ShieldAlert,
      badge: "sos" as const,
    })),
    ...qrScanLogs.map((q) => ({
      id: `act-${q.id}`,
      type: "QR" as const,
      title: `QR Scan: ${q.qrLabel}`,
      desc: `${q.action} at ${q.scannerLocation}`,
      time: q.timestamp,
      icon: QrCode,
      badge: "info" as const,
    })),
    ...journeys.map((j) => ({
      id: `act-${j.id}`,
      type: "GPS" as const,
      title: `Journey: ${j.memberName}`,
      desc: `${j.origin} → ${j.destination} (${j.distanceKm} km)`,
      time: j.startedAt,
      icon: MapPin,
      badge: "safe" as const,
    })),
    ...notifications
      .filter((n) => n.category === "Anti-Theft")
      .map((n) => ({
        id: `act-${n.id}`,
        type: "DEVICE" as const,
        title: n.title,
        desc: n.message,
        time: n.timestamp,
        icon: Smartphone,
        badge: "caution" as const,
      })),
  ];

  const visible = filter === "ALL" ? events : events.filter((e) => e.type === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Safety Activity Timeline</h1>
        <p className="text-sm text-slate-400 mt-1">
          Unified chronological feed across SOS alerts, live GPS journeys, QR scans, and device
          security checks.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["ALL", "SOS", "GPS", "QR", "DEVICE"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="surface-card rounded-2xl p-6">
        <div className="space-y-5 border-l-2 border-white/10 pl-5 ml-2">
          {visible.map((ev) => {
            const Icon = ev.icon;
            return (
              <div key={ev.id} className="relative">
                <span className="absolute -left-[29px] top-1 w-4 h-4 rounded-full bg-[#0d1424] border-2 border-blue-400 flex items-center justify-center" />
                <div className="p-4 rounded-xl bg-slate-950/65 border border-white/6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <Icon className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-white">{ev.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{ev.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={ev.badge}>{ev.type}</Badge>
                    <span className="text-[11px] font-mono text-slate-500">{ev.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
          {visible.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-400 flex flex-col items-center gap-2">
              <Activity className="w-5 h-5 text-slate-500" />
              No activity items match this filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { CheckCircle2, Radio, ShieldAlert } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { SOSIncident } from "@/types/safety";

export default function AdminEmergencyMonitoringPage() {
  const { sosIncidents, setSosIncidents, addAuditLog, showToast } = useDemo();
  const [filter, setFilter] = useState<"ALL" | "OPEN" | "RESOLVED">("ALL");

  const updateIncidentStatus = (id: string, nextStatus: SOSIncident["status"]) => {
    setSosIncidents((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: nextStatus,
              resolvedAt: nextStatus === "Resolved" ? "Just now (Demo)" : s.resolvedAt,
            }
          : s
      )
    );
    addAuditLog({
      actor: "Elena Rostova",
      role: "Incident Commander",
      action: `Updated SOS ${id} to ${nextStatus}`,
      module: "SOS",
      severity: nextStatus === "Resolved" ? "Info" : "Critical",
      ipAddress: "10.24.18.42",
      details: `Simulated command queue transition to ${nextStatus}.`,
    });
    showToast(`Incident ${id}: ${nextStatus}`, "Demo dispatch queue updated.", "info");
  };

  const visible = sosIncidents.filter((s) => {
    if (filter === "OPEN") return s.status !== "Resolved" && s.status !== "Cancelled";
    if (filter === "RESOLVED") return s.status === "Resolved" || s.status === "Cancelled";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-white">Emergency Monitoring Queue</h1>
            <Badge variant="sos" dot>
              SIMULATED DISPATCH
            </Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Triage, acknowledge, dispatch, and resolve simulated SOS, Crash, and SIM-Tamper
            incidents.
          </p>
        </div>

        <div className="flex gap-1.5">
          {(["ALL", "OPEN", "RESOLVED"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                filter === f
                  ? "bg-rose-600 text-white"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visible.map((s) => (
          <div
            key={s.id}
            className={`surface-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
              s.status === "Active" ? "border-rose-500/45 bg-rose-950/15" : ""
            }`}
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-bold text-white">{s.id}</span>
                <Badge variant={s.severity === "Critical" ? "sos" : "caution"}>
                  {s.severity}
                </Badge>
                <Badge
                  variant={
                    s.status === "Resolved"
                      ? "safe"
                      : s.status === "Cancelled"
                        ? "offline"
                        : "sos"
                  }
                  dot={s.status === "Active"}
                >
                  {s.status}
                </Badge>
                <span className="text-xs text-slate-400">• {s.triggerType}</span>
              </div>

              <p className="text-sm font-medium text-white">
                {s.userName} <span className="text-slate-400 font-normal">at {s.location}</span>
              </p>
              <p className="text-xs text-slate-400">
                Coords: <span className="font-mono text-cyan-300">{s.coords}</span> • Triggered:{" "}
                {s.triggeredAt} • Contacts notified: {s.notifiedContacts}
              </p>
              <p className="text-xs text-slate-300">{s.notes}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {s.status === "Active" && (
                <button
                  type="button"
                  onClick={() => updateIncidentStatus(s.id, "Acknowledged")}
                  className="px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-500/35 text-amber-200 hover:bg-amber-500/30 text-xs font-semibold"
                >
                  Acknowledge
                </button>
              )}
              {(s.status === "Active" || s.status === "Acknowledged") && (
                <button
                  type="button"
                  onClick={() => updateIncidentStatus(s.id, "Dispatched")}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600/25 border border-blue-500/40 text-blue-200 hover:bg-blue-600/35 text-xs font-semibold"
                >
                  <Radio className="w-3.5 h-3.5" />
                  Dispatch Response
                </button>
              )}
              {s.status !== "Resolved" && s.status !== "Cancelled" && (
                <button
                  type="button"
                  onClick={() => updateIncidentStatus(s.id, "Resolved")}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mark Resolved
                </button>
              )}
              {s.status === "Resolved" && (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Closed {s.resolvedAt}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

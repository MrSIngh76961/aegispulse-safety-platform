"use client";

import React, { useState } from "react";
import { MapPin, Radio } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { InteractiveMap } from "@/components/ui/InteractiveMap";

export default function AdminLiveTrackingMonitoringPage() {
  const { familyMembers } = useDemo();
  const [selectedId, setSelectedId] = useState(familyMembers[0]?.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-white">Live Tracking Monitoring</h1>
            <Badge variant="violet" className="font-mono text-[10px]">
              SIMULATED OPS STREAM
            </Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Monitor active tracking sessions, speed telemetry, and geofence boundaries across
            monitored accounts.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 surface-card rounded-2xl p-4 space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-cyan-400" />
            Active Sessions (Demo)
          </h2>
          <div className="space-y-2">
            {familyMembers.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`w-full text-left p-3 rounded-xl border transition-colors ${
                  selectedId === m.id
                    ? "bg-violet-600/20 border-violet-500/40"
                    : "bg-slate-950/60 border-white/6 hover:border-white/15"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{m.name}</span>
                  <Badge variant={m.status} dot>
                    {m.status}
                  </Badge>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-blue-400 shrink-0" />
                  {m.locationName}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <InteractiveMap
            members={familyMembers}
            selectedId={selectedId}
            onSelectMember={(m) => setSelectedId(m.id)}
            heightClass="h-[460px]"
            badgeText="ADMIN OPS TELEMETRY (DEMO)"
          />
        </div>
      </div>
    </div>
  );
}

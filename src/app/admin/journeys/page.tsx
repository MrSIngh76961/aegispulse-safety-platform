"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminJourneyMonitoringPage() {
  const { journeys } = useDemo();
  const [query, setQuery] = useState("");

  const filtered = journeys.filter(
    (j) =>
      j.memberName.toLowerCase().includes(query.toLowerCase()) ||
      j.origin.toLowerCase().includes(query.toLowerCase()) ||
      j.destination.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Journey Monitoring</h1>
        <p className="text-sm text-slate-400 mt-1">
          Platform-wide active and completed trips with anomaly & hard-braking flags (Demo).
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by traveler or route..."
          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white"
        />
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Traveler</th>
                <th className="py-3 px-4">Route</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Speed (Avg/Max)</th>
                <th className="py-3 px-4">Safety Score</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {filtered.map((j) => (
                <tr key={j.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-mono text-violet-300">{j.id}</td>
                  <td className="py-3.5 px-4 font-semibold text-white">{j.memberName}</td>
                  <td className="py-3.5 px-4 text-slate-300">
                    {j.origin} → {j.destination}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{j.mode}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-300">
                    {j.avgSpeedKmh} / {j.maxSpeedKmh} km/h
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-emerald-400">{j.safetyScore}%</td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        j.status === "Active"
                          ? "moving"
                          : j.status === "Flagged"
                            ? "caution"
                            : "safe"
                      }
                    >
                      {j.status}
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

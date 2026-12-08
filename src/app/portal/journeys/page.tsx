"use client";

import React, { useState } from "react";
import { Gauge, MapPin, Route, Search } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { JourneyRecord } from "@/types/safety";

export default function JourneyHistoryPage() {
  const { journeys } = useDemo();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "Active" | "Completed" | "Flagged">("ALL");
  const [selectedJourney, setSelectedJourney] = useState<JourneyRecord | null>(null);

  const filtered = journeys.filter((j) => {
    const matchesQuery =
      j.memberName.toLowerCase().includes(query.toLowerCase()) ||
      j.origin.toLowerCase().includes(query.toLowerCase()) ||
      j.destination.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || j.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Journey History</h1>
        <p className="text-sm text-slate-400 mt-1">
          Simulated route logs, speed telemetry, and driving safety scores across your family circle.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search member, origin, or destination..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "Active", "Completed", "Flagged"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === s
                  ? "bg-blue-600 text-white"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/50">
                <th className="py-3 px-4">Trip ID</th>
                <th className="py-3 px-4">Member</th>
                <th className="py-3 px-4">Route</th>
                <th className="py-3 px-4">Distance</th>
                <th className="py-3 px-4">Avg / Max Speed</th>
                <th className="py-3 px-4">Safety Score</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {filtered.map((j) => (
                <tr
                  key={j.id}
                  onClick={() => setSelectedJourney(j)}
                  className="hover:bg-white/[0.03] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{j.id}</td>
                  <td className="py-3.5 px-4 font-medium text-white">{j.memberName}</td>
                  <td className="py-3.5 px-4 text-slate-300">
                    {j.origin} → {j.destination}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-300">{j.distanceKm} km</td>
                  <td className="py-3.5 px-4 font-mono text-slate-400">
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

      <Modal
        open={!!selectedJourney}
        onClose={() => setSelectedJourney(null)}
        title={`Journey Inspector — ${selectedJourney?.id}`}
        subtitle="Simulated telemetry summary"
      >
        {selectedJourney && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950/70 border border-white/8 space-y-2">
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>
                  {selectedJourney.origin} → {selectedJourney.destination}
                </span>
              </div>
              <div className="flex items-center gap-4 text-slate-400 font-mono">
                <span>Start: {selectedJourney.startedAt}</span>
                <span>End: {selectedJourney.endedAt}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-white/8">
                <p className="text-slate-400 flex items-center gap-1">
                  <Route className="w-3.5 h-3.5 text-cyan-400" /> Distance
                </p>
                <p className="text-base font-semibold text-white mt-1">
                  {selectedJourney.distanceKm} km
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/70 border border-white/8">
                <p className="text-slate-400 flex items-center gap-1">
                  <Gauge className="w-3.5 h-3.5 text-amber-400" /> Max Speed
                </p>
                <p className="text-base font-semibold text-white mt-1">
                  {selectedJourney.maxSpeedKmh} km/h
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/70 border border-white/8">
                <p className="text-slate-400">Safety Score</p>
                <p className="text-base font-semibold text-emerald-400 mt-1">
                  {selectedJourney.safetyScore}/100
                </p>
              </div>
            </div>
            {selectedJourney.anomalyNote && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200">
                {selectedJourney.anomalyNote}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

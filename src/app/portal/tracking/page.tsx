"use client";

import React, { useState } from "react";
import {
  Battery,
  Compass,
  Gauge,
  History,
  MapPin,
  Navigation,
  Shield,
  Users,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { InteractiveMap } from "@/components/ui/InteractiveMap";

export default function LiveTrackingPage() {
  const { familyMembers, journeys, showToast } = useDemo();
  const [selectedId, setSelectedId] = useState(familyMembers[1]?.id || familyMembers[0]?.id);
  const [showRoute, setShowRoute] = useState(true);

  const selected = familyMembers.find((m) => m.id === selectedId) || familyMembers[0];
  const memberJourneys = journeys.filter((j) => j.memberId === selected?.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-white">Live Location Tracking</h1>
            <Badge variant="info" className="font-mono text-[10px]">
              DEMO TELEMETRY
            </Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Interactive simulated GPS map, speed telemetry, route path, and geofence zones.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowRoute((v) => !v)}
            className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
              showRoute
                ? "bg-blue-600/20 border-blue-500/40 text-blue-300"
                : "bg-white/5 border-white/10 text-slate-400"
            }`}
          >
            Route Overlay: {showRoute ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={() =>
              showToast(
                "Simulated Ping Sent",
                `Requested fresh demo coordinates from ${selected?.name}.`,
                "info"
              )
            }
            className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
          >
            Ping Location (Demo)
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Family Member Selector */}
        <div className="lg:col-span-3 space-y-3">
          <div className="surface-card rounded-2xl p-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-blue-400" />
              Select Family Member
            </h2>
            <div className="space-y-2">
              {familyMembers.map((m) => {
                const active = m.id === selected?.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      active
                        ? "bg-blue-600/18 border-blue-500/40 shadow-lg"
                        : "bg-slate-950/50 border-white/6 hover:border-white/15"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-white truncate">{m.name}</span>
                      <Badge variant={m.status} dot>
                        {m.status}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate mt-1">{m.locationName}</p>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-2">
                      <span>{m.speedKmh} km/h</span>
                      <span>Bat {m.battery}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Speed & Geofence Panel */}
          {selected && (
            <div className="surface-card rounded-2xl p-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Telemetry Inspector
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-white/6">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                    Speed
                  </div>
                  <p className="text-lg font-semibold text-white mt-1 font-mono">
                    {selected.speedKmh} <span className="text-xs text-slate-400">km/h</span>
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-white/6">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Battery className="w-3.5 h-3.5 text-emerald-400" />
                    Battery
                  </div>
                  <p className="text-lg font-semibold text-white mt-1 font-mono">
                    {selected.battery}%
                  </p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/70 border border-white/6 space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  Active Geofence
                </div>
                <p className="font-medium text-white">{selected.geofence}</p>
                <p className="text-[11px] font-mono text-slate-500">
                  Updated: {selected.lastUpdated}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Large Interactive Map + Journey Info */}
        <div className="lg:col-span-9 space-y-6">
          <InteractiveMap
            members={familyMembers}
            selectedId={selected?.id}
            onSelectMember={(m) => setSelectedId(m.id)}
            showRoute={showRoute}
            heightClass="h-[460px]"
          />

          <div className="grid md:grid-cols-2 gap-4">
            <div className="surface-card rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Navigation className="w-4 h-4 text-blue-400" />
                Active Journey Information
              </h3>
              {selected && (
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-white/6">
                    <span className="text-slate-400">Member</span>
                    <span className="text-white font-medium">{selected.name}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/6">
                    <span className="text-slate-400">Current Location</span>
                    <span className="text-white font-medium">{selected.locationName}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/6">
                    <span className="text-slate-400">Coordinates (Demo)</span>
                    <span className="font-mono text-cyan-300">
                      {selected.coords.lat.toFixed(4)}° N, {selected.coords.lng.toFixed(4)}° E
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-400">Location Sharing</span>
                    <Badge variant={selected.sharingEnabled ? "safe" : "offline"}>
                      {selected.sharingEnabled ? "Active" : "Paused"}
                    </Badge>
                  </div>
                </div>
              )}
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <History className="w-4 h-4 text-cyan-400" />
                Recent Location History ({selected?.name.split(" ")[0]})
              </h3>
              <div className="space-y-2">
                {(memberJourneys.length ? memberJourneys : journeys.slice(0, 2)).map((j) => (
                  <div
                    key={j.id}
                    className="p-3 rounded-xl bg-slate-950/60 border border-white/6 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-white truncate">
                        {j.origin} → {j.destination}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {j.startedAt} • {j.distanceKm} km
                      </p>
                    </div>
                    <Badge variant={j.status === "Active" ? "moving" : "safe"}>{j.status}</Badge>
                  </div>
                ))}
                <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>All coordinates and speeds are simulated prototype data.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

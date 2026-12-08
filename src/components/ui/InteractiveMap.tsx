"use client";

import React, { useState } from "react";
import { Compass, LocateFixed, Minus, Plus, Radio, Shield } from "lucide-react";
import { FamilyMember } from "@/types/safety";

interface InteractiveMapProps {
  members: FamilyMember[];
  selectedId?: string;
  onSelectMember?: (member: FamilyMember) => void;
  showGeofences?: boolean;
  showRoute?: boolean;
  heightClass?: string;
  badgeText?: string;
}

export function InteractiveMap({
  members,
  selectedId,
  onSelectMember,
  showGeofences = true,
  showRoute = true,
  heightClass = "h-[420px]",
  badgeText = "SIMULATED DEMO TELEMETRY",
}: InteractiveMapProps) {
  const [zoom, setZoom] = useState(1);
  const [showFences, setShowFences] = useState(showGeofences);

  const selected = members.find((m) => m.id === selectedId) || members[0];

  const handleZoomIn = () => setZoom((z) => Math.min(1.8, +(z + 0.2).toFixed(1)));
  const handleZoomOut = () => setZoom((z) => Math.max(0.8, +(z - 0.2).toFixed(1)));
  const handleReset = () => setZoom(1);

  return (
    <div
      className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-white/10 bg-[#070d1a] select-none`}
    >
      {/* Top Left Telemetry Pill */}
      <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 backdrop-blur-md">
          <Radio className="w-3 h-3 animate-pulse text-cyan-400" />
          {badgeText}
        </div>
        <button
          type="button"
          onClick={() => setShowFences((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border backdrop-blur-md transition-colors ${
            showFences
              ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
              : "bg-slate-950/80 border-white/10 text-slate-400"
          }`}
        >
          <Shield className="w-3 h-3" />
          Geofences {showFences ? "On" : "Off"}
        </button>
      </div>

      {/* Top Right Map Controls */}
      <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={handleZoomIn}
          className="p-2 rounded-lg bg-slate-950/85 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40 backdrop-blur-md transition-colors"
          title="Zoom in"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="p-2 rounded-lg bg-slate-950/85 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40 backdrop-blur-md transition-colors"
          title="Zoom out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="p-2 rounded-lg bg-slate-950/85 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40 backdrop-blur-md transition-colors"
          title="Recenter map"
        >
          <LocateFixed className="w-4 h-4" />
        </button>
      </div>

      {/* Zoomable Vector Cartography Layer */}
      <div
        className="w-full h-full transition-transform duration-300 ease-out origin-center relative"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#0f1e3a" />
              <stop offset="100%" stopColor="#060b16" />
            </radialGradient>
            <pattern id="gridPattern" width="10" height="10" patternUnits="userSpaceOnUse">
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="rgba(59,130,246,0.08)"
                strokeWidth="0.25"
              />
            </pattern>
          </defs>

          <rect width="100" height="100" fill="url(#mapGlow)" />
          <rect width="100" height="100" fill="url(#gridPattern)" />

          {/* Urban blocks / parks */}
          <rect x="8" y="12" width="16" height="12" rx="1.5" fill="rgba(16,185,129,0.05)" stroke="rgba(16,185,129,0.12)" strokeWidth="0.2" />
          <rect x="60" y="14" width="22" height="16" rx="1.5" fill="rgba(30,41,59,0.45)" />
          <rect x="14" y="55" width="18" height="20" rx="1.5" fill="rgba(30,41,59,0.35)" />
          <path d="M 76 68 Q 86 60 95 72 L 95 95 L 70 95 Z" fill="rgba(6,182,212,0.06)" />

          {/* Arterial roads */}
          <path
            d="M 0 38 Q 30 34 55 46 T 100 40"
            fill="none"
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="1.2"
          />
          <path
            d="M 42 0 Q 48 45 38 100"
            fill="none"
            stroke="rgba(148,163,184,0.16)"
            strokeWidth="1.1"
          />
          <path
            d="M 15 10 L 85 88"
            fill="none"
            stroke="rgba(148,163,184,0.1)"
            strokeWidth="0.7"
            strokeDasharray="1.5 1"
          />

          {/* Geofences */}
          {showFences && (
            <>
              <circle
                cx="48"
                cy="44"
                r="11"
                fill="rgba(16,185,129,0.07)"
                stroke="rgba(16,185,129,0.4)"
                strokeWidth="0.35"
                strokeDasharray="1.2 0.8"
              />
              <circle
                cx="34"
                cy="66"
                r="9"
                fill="rgba(6,182,212,0.07)"
                stroke="rgba(6,182,212,0.4)"
                strokeWidth="0.35"
                strokeDasharray="1.2 0.8"
              />
              <circle
                cx="68"
                cy="62"
                r="10"
                fill="rgba(59,130,246,0.06)"
                stroke="rgba(59,130,246,0.35)"
                strokeWidth="0.35"
                strokeDasharray="1.2 0.8"
              />
            </>
          )}

          {/* Simulated active route path */}
          {showRoute && (
            <path
              d="M 48 44 Q 58 50 68 62 T 82 70"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="0.8"
              strokeDasharray="1.8 1"
            />
          )}
        </svg>

        {/* Interactive Member Pins */}
        {members.map((m) => {
          const isSelected = selected?.id === m.id;
          const statusRing =
            m.status === "sos"
              ? "bg-rose-500 border-rose-200"
              : m.status === "caution"
                ? "bg-amber-500 border-amber-200"
                : m.status === "moving"
                  ? "bg-cyan-500 border-cyan-200"
                  : "bg-emerald-500 border-emerald-200";

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectMember?.(m)}
              style={{ left: `${m.coords.x}%`, top: `${m.coords.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group z-10 focus:outline-none"
            >
              {/* Pulse halo */}
              <span
                className={`absolute inset-0 -m-2 rounded-full opacity-35 animate-ping ${
                  m.status === "sos"
                    ? "bg-rose-500"
                    : m.status === "moving"
                      ? "bg-cyan-400"
                      : "bg-emerald-400"
                }`}
              />
              <div
                className={`relative w-8 h-8 rounded-full border-2 flex items-center justify-center text-[11px] font-bold text-white shadow-lg transition-transform ${statusRing} ${
                  isSelected ? "scale-125 ring-4 ring-white/25" : "group-hover:scale-110"
                }`}
              >
                {m.avatarInitials}
              </div>
              <div
                className={`mt-1 px-2 py-0.5 rounded bg-slate-950/90 border border-white/10 text-[10px] font-medium text-slate-200 whitespace-nowrap shadow-md transition-opacity ${
                  isSelected ? "opacity-100" : "opacity-80 group-hover:opacity-100"
                }`}
              >
                {m.name.split(" ")[0]} {m.speedKmh > 0 ? `• ${m.speedKmh} km/h` : ""}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Selected Telemetry Bar */}
      {selected && (
        <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/85 border border-white/10 backdrop-blur-md text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <Compass className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="truncate">
              <span className="font-semibold text-white">{selected.name}</span>
              <span className="text-slate-400"> — {selected.locationName}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-300 shrink-0">
            <span>
              {selected.coords.lat.toFixed(4)}°, {selected.coords.lng.toFixed(4)}°
            </span>
            <span className="text-cyan-400">{selected.speedKmh} km/h</span>
            <span className="text-emerald-400">Zoom {zoom.toFixed(1)}x</span>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React from "react";
import { Battery, Lock } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminDeviceManagementPage() {
  const { devices, setDevices, showToast } = useDemo();

  const toggleLock = (id: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, antiTheftLock: !d.antiTheftLock } : d))
    );
    showToast("Device Lock Policy Updated", "Simulated anti-theft state toggled.", "info");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Device Management</h1>
        <p className="text-sm text-slate-400 mt-1">
          Fleet-wide smartphones, GPS trackers, wearables, and AI Dashcam telemetry.
        </p>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">Device</th>
                <th className="py-3 px-4">Serial / IMEI</th>
                <th className="py-3 px-4">Owner</th>
                <th className="py-3 px-4">Battery</th>
                <th className="py-3 px-4">SIM Guard</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Anti-Theft</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {devices.map((d) => (
                <tr key={d.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-white">{d.name}</p>
                    <p className="text-[11px] text-slate-400">
                      {d.category} • {d.osOrFirmware}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-300">{d.imeiOrSerial}</td>
                  <td className="py-3.5 px-4 text-slate-300">{d.ownerName}</td>
                  <td className="py-3.5 px-4 font-mono text-emerald-400">
                    <span className="inline-flex items-center gap-1">
                      <Battery className="w-3.5 h-3.5" />
                      {d.battery}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={d.simProtection === "Locked" ? "safe" : "neutral"}>
                      {d.simProtection}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={d.status === "Online" ? "safe" : "offline"} dot>
                      {d.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => toggleLock(d.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border ${
                        d.antiTheftLock
                          ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                          : "bg-white/5 border-white/10 text-slate-400"
                      }`}
                    >
                      <Lock className="w-3 h-3" />
                      {d.antiTheftLock ? "Locked" : "Unlocked"}
                    </button>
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

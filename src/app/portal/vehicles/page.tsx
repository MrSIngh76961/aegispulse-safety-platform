"use client";

import React, { useState } from "react";
import { Car, MapPin, Plus, QrCode, ShieldAlert, Video } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Vehicle } from "@/types/safety";

export default function VehiclesPage() {
  const { vehicles, setVehicles, showToast } = useDemo();
  const [openAdd, setOpenAdd] = useState(false);
  const [name, setName] = useState("");
  const [plate, setPlate] = useState("");
  const [type, setType] = useState<Vehicle["type"]>("SUV");

  const toggleFlag = (id: string, field: "dashcamConnected" | "crashDetection") => {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, [field]: !v[field] } : v)));
    showToast("Vehicle Setting Updated", "Saved in local demo state.", "info");
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !plate.trim()) return;
    const item: Vehicle = {
      id: `VEH-${Date.now().toString().slice(-3)}`,
      name: name.trim(),
      type,
      plateNumber: plate.trim().toUpperCase(),
      color: "Midnight Navy",
      qrTagCode: `AEGIS-VEH-${plate.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6)}`,
      dashcamConnected: false,
      crashDetection: true,
      parkedLocation: "Indiranagar Home",
      status: "Parked",
      lastTripAt: "Just added",
    };
    setVehicles((prev) => [item, ...prev]);
    setOpenAdd(false);
    setName("");
    setPlate("");
    showToast("Vehicle Registered (Demo)", `${item.name} added to your garage.`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Vehicle Management</h1>
          <p className="text-sm text-slate-400 mt-1">
            Monitor linked vehicles, AI Dashcam status, crash detection, and Smart QR decals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpenAdd(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
        >
          <Plus className="w-4 h-4" />
          Add Vehicle
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {vehicles.map((v) => (
          <div key={v.id} className="surface-card rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                  <Car className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{v.name}</h3>
                  <p className="text-xs font-mono text-cyan-300">
                    {v.plateNumber} • {v.type}
                  </p>
                </div>
              </div>
              <Badge variant={v.status === "Moving" ? "moving" : "safe"} dot>
                {v.status}
              </Badge>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/65 border border-white/6 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  Location
                </span>
                <span className="text-white">{v.parkedLocation}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                  Linked QR Tag
                </span>
                <span className="font-mono text-emerald-300">{v.qrTagCode}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => toggleFlag(v.id, "dashcamConnected")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  v.dashcamConnected
                    ? "bg-violet-500/15 border-violet-500/35 text-violet-300"
                    : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                AI Dashcam: {v.dashcamConnected ? "Connected" : "Off"}
              </button>
              <button
                type="button"
                onClick={() => toggleFlag(v.id, "crashDetection")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  v.crashDetection
                    ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                    : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Crash Detection: {v.crashDetection ? "Armed" : "Off"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={openAdd} onClose={() => setOpenAdd(false)} title="Register Vehicle (Demo)">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Vehicle Model</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Tata Nexon EV"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Plate Number</label>
              <input
                type="text"
                required
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
                placeholder="KA-01-XX-0001"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as Vehicle["type"])}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              >
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="EV">EV</option>
                <option value="Two-Wheeler">Two-Wheeler</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpenAdd(false)}
              className="px-4 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
            >
              Save Vehicle
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

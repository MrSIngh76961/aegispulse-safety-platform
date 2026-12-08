"use client";

import React, { useState } from "react";
import { Battery, MapPin, Plus, Radio, Trash2, Users } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { FamilyMember } from "@/types/safety";

export default function FamilyMembersPage() {
  const { familyMembers, setFamilyMembers, showToast } = useDemo();
  const [openAdd, setOpenAdd] = useState(false);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Sibling");
  const [phone, setPhone] = useState("");

  const toggleSharing = (id: string) => {
    setFamilyMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, sharingEnabled: !m.sharingEnabled } : m))
    );
    showToast("Circle Sharing Updated", "Demo member visibility toggled.", "info");
  };

  const removeMember = (id: string) => {
    setFamilyMembers((prev) => prev.filter((m) => m.id !== id));
    showToast("Member Removed", "Family member removed from demo circle.", "warning");
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const initials = name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const newMember: FamilyMember = {
      id: `FAM-${Date.now().toString().slice(-3)}`,
      name: name.trim(),
      relation,
      phone: phone.trim(),
      status: "safe",
      battery: 94,
      speedKmh: 0,
      locationName: "Indiranagar 100ft Rd, Bengaluru",
      coords: { x: 52, y: 48, lat: 12.9765, lng: 77.6412 },
      geofence: "Home Safe Zone",
      lastUpdated: "Just now",
      sharingEnabled: true,
      avatarInitials: initials || "FM",
      accentColor: "#8b5cf6",
    };
    setFamilyMembers((prev) => [...prev, newMember]);
    setOpenAdd(false);
    setName("");
    setPhone("");
    showToast("Family Member Added", `${newMember.name} joined your demo circle.`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Family Members</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your protected family circle, live GPS sharing, and safe-zone status.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpenAdd(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-lg shadow-blue-600/25"
        >
          <Plus className="w-4 h-4" />
          Add Family Member
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {familyMembers.map((m) => (
          <div
            key={m.id}
            className="surface-card surface-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                    style={{ backgroundColor: m.accentColor }}
                  >
                    {m.avatarInitials}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{m.name}</h3>
                    <p className="text-xs text-slate-400">{m.relation}</p>
                  </div>
                </div>
                <Badge variant={m.status} dot>
                  {m.status.toUpperCase()}
                </Badge>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/65 border border-white/6 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">{m.locationName}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Battery className="w-3.5 h-3.5 text-emerald-400" />
                    {m.battery}%
                  </span>
                  <span>{m.geofence}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/8 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleSharing(m.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  m.sharingEnabled
                    ? "bg-emerald-500/12 border-emerald-500/30 text-emerald-300"
                    : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                <Radio className="w-3.5 h-3.5" />
                {m.sharingEnabled ? "Sharing On" : "Paused"}
              </button>

              {m.id !== "FAM-01" && (
                <button
                  type="button"
                  onClick={() => removeMember(m.id)}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  aria-label="Remove member"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        title="Invite Family Member (Demo)"
        subtitle="Adds a simulated member to your local circle."
      >
        <form onSubmit={handleAddMember} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Arjun Mehta"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Relationship</label>
              <select
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              >
                <option value="Spouse">Spouse</option>
                <option value="Child">Child</option>
                <option value="Parent">Parent</option>
                <option value="Sibling">Sibling</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Mobile</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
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
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white inline-flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5" />
              Add to Circle
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

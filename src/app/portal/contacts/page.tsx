"use client";

import React, { useState } from "react";
import { BellRing, Mail, PhoneCall, Plus, Trash2 } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { EmergencyContact } from "@/types/safety";

export default function EmergencyContactsPage() {
  const { emergencyContacts, setEmergencyContacts, showToast } = useDemo();
  const [openAdd, setOpenAdd] = useState(false);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Friend");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [priority, setPriority] = useState<1 | 2 | 3>(2);

  const toggleChannel = (id: string, ch: "whatsapp" | "sms" | "ivr") => {
    setEmergencyContacts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, channels: { ...c.channels, [ch]: !c.channels[ch] } } : c
      )
    );
    showToast("Alert Channel Updated", `Updated ${ch.toUpperCase()} preference.`, "info");
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const item: EmergencyContact = {
      id: `EC-${Date.now().toString().slice(-3)}`,
      name: name.trim(),
      relation,
      phone: phone.trim(),
      email: email.trim() || "contact@demo.org",
      priority,
      channels: { whatsapp: true, sms: true, ivr: priority === 1 },
      verified: true,
    };
    setEmergencyContacts((prev) => [...prev, item]);
    setOpenAdd(false);
    setName("");
    setPhone("");
    setEmail("");
    showToast("Emergency Contact Added", `${item.name} added to Tier ${priority}.`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Emergency Contacts</h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure escalation tiers and WhatsApp, SMS, and IVR voice alert channels.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpenAdd(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-lg shadow-blue-600/25"
        >
          <Plus className="w-4 h-4" />
          Add Emergency Contact
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {emergencyContacts.map((c) => (
          <div
            key={c.id}
            className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-white">{c.name}</h3>
                  <Badge variant={c.priority === 1 ? "sos" : "info"}>Tier {c.priority}</Badge>
                </div>
                <p className="text-xs text-slate-400 mt-1">{c.relation}</p>
                <div className="mt-2 space-y-1 text-xs text-slate-300">
                  <p className="flex items-center gap-2 font-mono">
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                    {c.phone}
                  </p>
                  <p className="flex items-center gap-2 text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-blue-400" />
                    {c.email}
                  </p>
                </div>
              </div>
              <Badge variant={c.verified ? "safe" : "caution"}>
                {c.verified ? "Verified" : "Unverified"}
              </Badge>
            </div>

            <div className="pt-3 border-t border-white/8 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(["whatsapp", "sms", "ivr"] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => toggleChannel(c.id, ch)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                      c.channels[ch]
                        ? "bg-blue-600/20 border-blue-500/40 text-blue-300"
                        : "bg-white/5 border-white/10 text-slate-500"
                    }`}
                  >
                    {ch.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      "Simulated Test Alert",
                      `Demo ping sent to ${c.name} (no real SMS/WhatsApp sent).`,
                      "info"
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 border border-white/10"
                >
                  <BellRing className="w-3 h-3" />
                  Test
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmergencyContacts((prev) => prev.filter((item) => item.id !== c.id));
                    showToast("Contact Deleted", `${c.name} removed.`, "warning");
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        title="Add Emergency Contact"
        subtitle="Contacts receive simulated SOS broadcasts in priority order."
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Relation</label>
              <input
                type="text"
                required
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Phone</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Priority Tier</label>
              <select
                value={priority}
                onChange={(e) => setPriority(Number(e.target.value) as 1 | 2 | 3)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              >
                <option value={1}>Tier 1 (Immediate)</option>
                <option value={2}>Tier 2 (Secondary)</option>
                <option value={3}>Tier 3 (Escalation)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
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
              Save Contact
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

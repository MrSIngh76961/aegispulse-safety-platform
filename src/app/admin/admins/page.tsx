"use client";

import React, { useState } from "react";
import { Plus, ShieldCheck, UserCheck } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { AdminStaff } from "@/types/safety";

export default function AdminManagementPage() {
  const { adminStaff, setAdminStaff, showToast } = useDemo();
  const [openInvite, setOpenInvite] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminStaff["role"]>("Support Ops");

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const item: AdminStaff = {
      id: `ADM-${Date.now().toString().slice(-3)}`,
      name: name.trim(),
      email: email.trim(),
      role,
      twoFactorEnabled: true,
      status: "Active",
      lastLogin: "Invited (Demo)",
    };
    setAdminStaff((prev) => [item, ...prev]);
    setOpenInvite(false);
    setName("");
    setEmail("");
    showToast("Admin Invited (Demo)", `${item.name} added as ${item.role}.`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Admin Management</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage operations staff, role assignments, and 2FA enforcement.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpenInvite(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
        >
          <Plus className="w-4 h-4" />
          Invite Admin
        </button>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">2FA Security</th>
                <th className="py-3 px-4">Last Login</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {adminStaff.map((a) => (
                <tr key={a.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-white">{a.name}</p>
                    <p className="text-[11px] text-slate-400">{a.email}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant="violet">{a.role}</Badge>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        a.twoFactorEnabled ? "text-emerald-400" : "text-amber-400"
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {a.twoFactorEnabled ? "Enabled" : "Pending"}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{a.lastLogin}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={a.status === "Active" ? "safe" : "offline"}>{a.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={openInvite} onClose={() => setOpenInvite(false)} title="Invite Admin Staff">
        <form onSubmit={handleInvite} className="space-y-4">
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
            <label className="block text-xs font-medium text-slate-300 mb-1">Work Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminStaff["role"])}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            >
              <option value="Super Admin">Super Admin</option>
              <option value="Incident Commander">Incident Commander</option>
              <option value="Support Ops">Support Ops</option>
              <option value="Billing Auditor">Billing Auditor</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpenInvite(false)}
              className="px-4 py-2 rounded-lg text-xs text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white inline-flex items-center gap-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              Send Demo Invite
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

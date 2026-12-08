"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Cpu, QrCode, ShieldAlert, Users } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminUserDetailsPage() {
  const params = useParams<{ id: string }>();
  const { adminUsers, setAdminUsers, showToast } = useDemo();
  const user = adminUsers.find((u) => u.id === params.id) || adminUsers[0];

  const toggleStatus = () => {
    const next = user.status === "Active" ? "Suspended" : "Active";
    setAdminUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: next as "Active" | "Suspended" } : u))
    );
    showToast(`Account ${next}`, `${user.name} (${user.id}) updated.`, "info");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/users"
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-semibold text-white">{user.name}</h1>
              <Badge variant={user.status === "Active" ? "safe" : "sos"}>{user.status}</Badge>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-0.5">
              {user.id} • {user.email} • {user.phone}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleStatus}
          className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
        >
          {user.status === "Active" ? "Suspend User (Demo)" : "Reactivate User (Demo)"}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card rounded-xl p-4">
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-blue-400" /> Family Circle
          </p>
          <p className="text-2xl font-semibold text-white mt-1">{user.familyCount}</p>
        </div>
        <div className="surface-card rounded-xl p-4">
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" /> Linked Devices
          </p>
          <p className="text-2xl font-semibold text-white mt-1">{user.devicesCount}</p>
        </div>
        <div className="surface-card rounded-xl p-4">
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <QrCode className="w-3.5 h-3.5 text-emerald-400" /> QR Tags
          </p>
          <p className="text-2xl font-semibold text-white mt-1">{user.qrCount}</p>
        </div>
        <div className="surface-card rounded-xl p-4">
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" /> SOS Events
          </p>
          <p className="text-2xl font-semibold text-white mt-1">{user.sosCount}</p>
        </div>
      </div>

      <div className="surface-card rounded-2xl p-6 grid md:grid-cols-2 gap-6 text-xs">
        <div className="space-y-2.5">
          <h2 className="text-sm font-semibold text-white">Account Metadata</h2>
          <div className="flex justify-between py-1.5 border-b border-white/6">
            <span className="text-slate-400">City</span>
            <span className="text-white">{user.city}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-white/6">
            <span className="text-slate-400">Subscription Plan</span>
            <Badge variant="info">{user.plan}</Badge>
          </div>
          <div className="flex justify-between py-1.5 border-b border-white/6">
            <span className="text-slate-400">Joined</span>
            <span className="text-white font-mono">{user.joinedAt}</span>
          </div>
          <div className="flex justify-between py-1.5">
            <span className="text-slate-400">Last Active</span>
            <span className="text-emerald-400">{user.lastActive}</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-sm font-semibold text-white">Compliance & Security</h2>
          <p className="text-slate-400 leading-relaxed">
            Identity verified via OTP during onboarding. Anti-theft SIM guard and encrypted SOS
            recording storage are provisioned according to the {user.plan} tier.
          </p>
        </div>
      </div>
    </div>
  );
}

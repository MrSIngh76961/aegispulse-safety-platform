"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, UsersRound } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminFamilyManagementPage() {
  const { adminUsers } = useDemo();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Family Circle Management</h1>
        <p className="text-sm text-slate-400 mt-1">
          Inspect household safety circles, member quotas, and guardian verification status.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {adminUsers.map((u) => (
          <div key={u.id} className="surface-card rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center">
                  <UsersRound className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{u.name} Circle</h3>
                  <p className="text-xs text-slate-400">{u.city}</p>
                </div>
              </div>
              <Badge variant={u.status === "Active" ? "safe" : "caution"}>{u.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/65 border border-white/6">
                <span className="text-slate-400 block text-[11px]">Members</span>
                <span className="font-semibold text-white">{u.familyCount} Linked</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/65 border border-white/6">
                <span className="text-slate-400 block text-[11px]">Plan Tier</span>
                <span className="font-semibold text-cyan-300">{u.plan}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/8 text-xs">
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Guardian Verified
              </span>
              <Link
                href={`/admin/users/${u.id}`}
                className="text-violet-400 hover:text-violet-300 font-medium"
              >
                Inspect →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

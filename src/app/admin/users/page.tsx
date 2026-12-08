"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpDown, Eye, Search, UserCheck, UserX } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminUserManagementPage() {
  const { adminUsers, setAdminUsers, showToast, addAuditLog } = useDemo();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "Active" | "Suspended" | "Pending">("ALL");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const perPage = 5;

  const filtered = adminUsers
    .filter((u) => {
      const q = query.toLowerCase();
      const matchQ =
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q);
      const matchS = statusFilter === "ALL" || u.status === statusFilter;
      return matchQ && matchS;
    })
    .sort((a, b) => (sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleStatus = (id: string, current: string) => {
    const next = current === "Active" ? "Suspended" : "Active";
    setAdminUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: next as "Active" | "Suspended" } : u))
    );
    addAuditLog({
      actor: "Vikramaditya Sen",
      role: "Super Admin",
      action: `${next === "Suspended" ? "Suspended" : "Activated"} User ${id}`,
      module: "Users",
      severity: next === "Suspended" ? "Warning" : "Info",
      ipAddress: "10.24.11.09",
      details: `Demo status changed to ${next}.`,
    });
    showToast(`User ${next} (Demo)`, `Account ${id} updated.`, "info");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">User Management</h1>
        <p className="text-sm text-slate-400 mt-1">
          Search, filter, inspect, and manage registered platform subscribers.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, ID, email, or city..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(["ALL", "Active", "Suspended", "Pending"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setStatusFilter(s);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                statusFilter === s
                  ? "bg-violet-600 text-white"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSortAsc((v) => !v)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            Name {sortAsc ? "A-Z" : "Z-A"}
          </button>
        </div>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">User ID</th>
                <th className="py-3 px-4">Name & Email</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Assets (Fam/Dev/QR)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {paged.map((u) => (
                <tr key={u.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-mono text-violet-300">{u.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-white">{u.name}</p>
                    <p className="text-[11px] text-slate-400">{u.email}</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">{u.city}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant="info">{u.plan}</Badge>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-300">
                    {u.familyCount} / {u.devicesCount} / {u.qrCount}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        u.status === "Active"
                          ? "safe"
                          : u.status === "Suspended"
                            ? "sos"
                            : "caution"
                      }
                    >
                      {u.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/admin/users/${u.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                      >
                        <Eye className="w-3 h-3" />
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleStatus(u.id, u.status)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                      >
                        {u.status === "Active" ? (
                          <>
                            <UserX className="w-3 h-3 text-rose-400" />
                            Suspend
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-3 h-3 text-emerald-400" />
                            Activate
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-white/8 flex items-center justify-between text-xs text-slate-400">
          <span>
            Showing {paged.length} of {filtered.length} users
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-2.5 py-1 rounded bg-white/5 disabled:opacity-40"
            >
              Prev
            </button>
            <span>
              Page {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-2.5 py-1 rounded bg-white/5 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

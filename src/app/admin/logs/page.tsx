"use client";

import React, { useState } from "react";
import { FileText, Search } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { AuditLogEntry } from "@/types/safety";

export default function AdminActivityLogsPage() {
  const { auditLogs } = useDemo();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<AuditLogEntry | null>(null);

  const filtered = auditLogs.filter(
    (l) =>
      l.actor.toLowerCase().includes(query.toLowerCase()) ||
      l.action.toLowerCase().includes(query.toLowerCase()) ||
      l.module.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">System Activity Logs</h1>
        <p className="text-sm text-slate-400 mt-1">
          Immutable-style audit trail of administrative actions and automated triggers (Demo).
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search actor, action, or module..."
          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white"
        />
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Severity</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-mono text-slate-400">{l.timestamp}</td>
                  <td className="py-3.5 px-4 font-medium text-white">{l.actor}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant="info">{l.module}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-slate-200">{l.action}</td>
                  <td className="py-3.5 px-4">
                    <Badge
                      variant={
                        l.severity === "Critical"
                          ? "sos"
                          : l.severity === "Warning"
                            ? "caution"
                            : "safe"
                      }
                    >
                      {l.severity}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(l)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                    >
                      <FileText className="w-3 h-3" />
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={`Audit Entry ${selected?.id}`}
        subtitle={selected?.timestamp}
      >
        {selected && (
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/8 font-mono text-slate-300 space-y-1">
              <p>Actor: {selected.actor} ({selected.role})</p>
              <p>IP: {selected.ipAddress}</p>
              <p>Module: {selected.module}</p>
              <p className="text-cyan-300 pt-2">{selected.details}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { KeyRound, Save } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

const roleNames = ["Super Admin", "Incident Commander", "Support Ops", "Billing Auditor"] as const;
const permissionsList = [
  "View & Suspend Users",
  "Dispatch SOS Incidents",
  "Manage QR & Devices",
  "Issue Payment Refunds",
  "Edit System Config",
  "Export Analytics Reports",
];

export default function AdminRolesPermissionsPage() {
  const { showToast } = useDemo();
  const [matrix, setMatrix] = useState<Record<string, Record<string, boolean>>>({
    "Super Admin": Object.fromEntries(permissionsList.map((p) => [p, true])),
    "Incident Commander": {
      "View & Suspend Users": true,
      "Dispatch SOS Incidents": true,
      "Manage QR & Devices": true,
      "Issue Payment Refunds": false,
      "Edit System Config": false,
      "Export Analytics Reports": true,
    },
    "Support Ops": {
      "View & Suspend Users": true,
      "Dispatch SOS Incidents": false,
      "Manage QR & Devices": true,
      "Issue Payment Refunds": false,
      "Edit System Config": false,
      "Export Analytics Reports": false,
    },
    "Billing Auditor": {
      "View & Suspend Users": false,
      "Dispatch SOS Incidents": false,
      "Manage QR & Devices": false,
      "Issue Payment Refunds": true,
      "Edit System Config": false,
      "Export Analytics Reports": true,
    },
  });

  const togglePerm = (role: string, perm: string) => {
    setMatrix((prev) => ({
      ...prev,
      [role]: { ...prev[role], [perm]: !prev[role][perm] },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Roles & Permissions (RBAC)</h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure granular access control across Admin Console modules (Demo).
          </p>
        </div>
        <button
          type="button"
          onClick={() => showToast("RBAC Matrix Saved (Demo)", "Permissions updated.", "success")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
        >
          <Save className="w-4 h-4" />
          Save Matrix
        </button>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-violet-400" />
                    Permission
                  </span>
                </th>
                {roleNames.map((r) => (
                  <th key={r} className="py-3.5 px-4 text-center text-white">
                    {r}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {permissionsList.map((perm) => (
                <tr key={perm} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-medium text-slate-200">{perm}</td>
                  {roleNames.map((r) => (
                    <td key={r} className="py-3.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={!!matrix[r][perm]}
                        onChange={() => togglePerm(r, perm)}
                        className="w-4 h-4 accent-violet-500 cursor-pointer"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

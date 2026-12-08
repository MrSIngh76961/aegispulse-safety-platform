"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminPaymentManagementPage() {
  const { payments, setPayments, showToast, addAuditLog } = useDemo();
  const [gateway, setGateway] = useState<"ALL" | "Stripe" | "Razorpay">("ALL");

  const filtered = gateway === "ALL" ? payments : payments.filter((p) => p.gateway === gateway);

  const handleRefund = (id: string) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Refunded" } : p)));
    addAuditLog({
      actor: "Vikramaditya Sen",
      role: "Super Admin",
      action: `Issued Demo Refund for ${id}`,
      module: "Billing",
      severity: "Warning",
      ipAddress: "10.24.11.09",
      details: "Simulated payment refund in Admin Console.",
    });
    showToast("Demo Refund Processed", `Transaction ${id} marked Refunded.`, "warning");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Payment Management</h1>
          <p className="text-sm text-slate-400 mt-1">
            Review Stripe and Razorpay transactions (Simulated Demo Ledger).
          </p>
        </div>

        <div className="flex gap-1.5">
          {(["ALL", "Stripe", "Razorpay"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGateway(g)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                gateway === g
                  ? "bg-violet-600 text-white"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">Invoice</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Gateway</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-mono text-violet-300">{p.invoiceNo}</td>
                  <td className="py-3.5 px-4 font-medium text-white">{p.userName}</td>
                  <td className="py-3.5 px-4 text-slate-300">{p.plan}</td>
                  <td className="py-3.5 px-4 text-slate-300">{p.gateway}</td>
                  <td className="py-3.5 px-4 text-slate-400">{p.date}</td>
                  <td className="py-3.5 px-4 font-mono text-white">${p.amount}.00</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={p.status === "Paid" ? "safe" : "caution"}>{p.status}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {p.status === "Paid" ? (
                      <button
                        type="button"
                        onClick={() => handleRefund(p.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-rose-500/15 text-slate-200 hover:text-rose-300 border border-white/10"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Refund (Demo)
                      </button>
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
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

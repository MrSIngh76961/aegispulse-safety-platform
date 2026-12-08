"use client";

import React, { useState } from "react";
import { FileText, Receipt } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { PaymentTransaction } from "@/types/safety";

export default function PaymentHistoryPage() {
  const { payments, showToast } = useDemo();
  const [selectedInvoice, setSelectedInvoice] = useState<PaymentTransaction | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Payment History</h1>
        <p className="text-sm text-slate-400 mt-1">
          Demo billing ledger for Stripe and Razorpay transactions.
        </p>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/50">
                <th className="py-3 px-4">Invoice</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Gateway</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{p.invoiceNo}</td>
                  <td className="py-3.5 px-4 text-white font-medium">{p.plan}</td>
                  <td className="py-3.5 px-4 text-slate-300">{p.gateway}</td>
                  <td className="py-3.5 px-4 text-slate-400">{p.date}</td>
                  <td className="py-3.5 px-4 font-mono text-white">${p.amount}.00</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={p.status === "Paid" ? "safe" : "caution"}>{p.status}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedInvoice(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                    >
                      <FileText className="w-3 h-3" />
                      Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
        title={`Demo Invoice — ${selectedInvoice?.invoiceNo}`}
        subtitle="Frontend prototype receipt (no real financial transaction)"
      >
        {selectedInvoice && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-950/70 border border-white/8 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Billed To</span>
                <span className="text-white font-medium">{selectedInvoice.userName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Subscription</span>
                <span className="text-white">{selectedInvoice.plan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Gateway</span>
                <span className="text-white">{selectedInvoice.gateway} (Demo)</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/8 text-sm font-semibold">
                <span className="text-slate-300">Total</span>
                <span className="text-emerald-400">${selectedInvoice.amount}.00 USD</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                showToast("Demo Receipt Saved", "Simulated PDF export triggered.", "info");
                setSelectedInvoice(null);
              }}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white inline-flex items-center justify-center gap-2"
            >
              <Receipt className="w-4 h-4" />
              Download Demo Receipt
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

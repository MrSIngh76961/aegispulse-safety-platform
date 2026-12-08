"use client";

import React, { useState } from "react";
import { Eye, Power } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { QRGenerator } from "@/components/ui/QRGenerator";
import { QRTag } from "@/types/safety";

export default function AdminQRManagementPage() {
  const { qrTags, setQrTags, showToast } = useDemo();
  const [previewQr, setPreviewQr] = useState<QRTag | null>(null);

  const toggleStatus = (id: string) => {
    setQrTags((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, status: q.status === "Active" ? "Paused" : "Active" } : q
      )
    );
    showToast("QR Tag Status Updated", "Admin override saved locally.", "info");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">QR Code Management</h1>
        <p className="text-sm text-slate-400 mt-1">
          Audit issued Personal, Vehicle, and Luggage QR tags, scan volume, and activation state.
        </p>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/8 text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">Code</th>
                <th className="py-3 px-4">Label</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Scans</th>
                <th className="py-3 px-4">Last Scan Location</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6">
              {qrTags.map((q) => (
                <tr key={q.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 font-mono text-cyan-300">{q.code}</td>
                  <td className="py-3.5 px-4 font-medium text-white">{q.label}</td>
                  <td className="py-3.5 px-4 text-slate-300">{q.type}</td>
                  <td className="py-3.5 px-4 font-mono text-white">{q.scansCount}</td>
                  <td className="py-3.5 px-4 text-slate-400">{q.lastScanLocation}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={q.status === "Active" ? "safe" : "offline"}>{q.status}</Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewQr(q)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                      >
                        <Eye className="w-3 h-3" />
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleStatus(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                      >
                        <Power className="w-3 h-3" />
                        {q.status === "Active" ? "Pause" : "Enable"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!previewQr}
        onClose={() => setPreviewQr(null)}
        title={previewQr?.label || "QR Preview"}
        subtitle={previewQr?.code}
      >
        {previewQr && (
          <div className="flex flex-col items-center py-2">
            <QRGenerator value={previewQr.code} label={previewQr.code} sizePx={180} />
          </div>
        )}
      </Modal>
    </div>
  );
}

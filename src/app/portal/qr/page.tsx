"use client";

import React, { useState } from "react";
import {
  Car,
  MessageSquare,
  PhoneOff,
  Plus,
  Power,
  QrCode,
  Search,
  Send,
  User,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { QRGenerator } from "@/components/ui/QRGenerator";
import { QRTag } from "@/types/safety";

export default function QrSafetyPage() {
  const { qrTags, setQrTags, qrScanLogs, addQRScanLog, showToast } = useDemo();
  const [tab, setTab] = useState<"all" | "Personal" | "Vehicle" | "lostfound">("all");
  const [selectedQr, setSelectedQr] = useState<QRTag | null>(qrTags[0] || null);
  const [createOpen, setCreateOpen] = useState(false);

  // New QR form state
  const [newLabel, setNewLabel] = useState("");
  const [newType, setNewType] = useState<QRTag["type"]>("Vehicle");
  const [newLinked, setNewLinked] = useState("");
  const [newNote, setNewNote] = useState("");

  // Lost & Found simulator state
  const [finderMessage, setFinderMessage] = useState("");
  const [finderLocation, setFinderLocation] = useState("Indiranagar 12th Main");

  const filteredTags = qrTags.filter((q) => {
    if (tab === "Personal") return q.type === "Personal";
    if (tab === "Vehicle") return q.type === "Vehicle";
    return true;
  });

  const handleCreateQR = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newLinked.trim()) return;
    const code = `AEGIS-${newType.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 8999)}`;
    const created: QRTag = {
      id: `QR-${Date.now().toString().slice(-4)}`,
      code,
      label: newLabel.trim(),
      type: newType,
      linkedTo: newLinked.trim(),
      status: "Active",
      scansCount: 0,
      lastScannedAt: "Never",
      lastScanLocation: "Not scanned yet",
      anonymousCallEnabled: true,
      whatsappRelayEnabled: true,
      emergencyNote: newNote.trim() || "Contact owner anonymously via AegisPulse relay.",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setQrTags((prev) => [created, ...prev]);
    setSelectedQr(created);
    setCreateOpen(false);
    setNewLabel("");
    setNewLinked("");
    setNewNote("");
    showToast("QR Safety Tag Generated", `${code} is ready for download.`, "success");
  };

  const toggleQrStatus = (id: string) => {
    setQrTags((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, status: q.status === "Active" ? "Paused" : "Active" } : q
      )
    );
    showToast("QR Tag Status Updated", "Activation state saved locally.", "info");
  };

  const handleSimulateLostFound = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQr || !finderMessage.trim()) return;
    addQRScanLog({
      id: `SCN-${Date.now().toString().slice(-4)}`,
      qrId: selectedQr.id,
      qrLabel: selectedQr.label,
      scannerLocation: finderLocation,
      timestamp: "Just now (Demo)",
      action: "Sent Lost & Found Message",
      messagePreview: finderMessage.trim(),
    });
    setFinderMessage("");
    showToast(
      "Anonymous Message Relayed (Demo)",
      "Finder message logged without exposing phone numbers.",
      "success"
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">QR Safety & Lost & Found</h1>
          <p className="text-sm text-slate-400 mt-1">
            Generate downloadable Personal & Vehicle QR tags with masked calling and anonymous
            WhatsApp relay.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Generate New QR Tag
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/8 pb-3">
        {(
          [
            { id: "all", label: `All QR Tags (${qrTags.length})` },
            { id: "Personal", label: "Personal QR Cards" },
            { id: "Vehicle", label: "Vehicle QR Cards" },
            { id: "lostfound", label: "Lost & Found Relay" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              tab === t.id
                ? "bg-blue-600 text-white"
                : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "lostfound" ? (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-400" />
              Simulate Finder Scan & Anonymous Message
            </h2>
            <p className="text-xs text-slate-400">
              Test how a passerby or Good Samaritan contacts you after scanning a QR tag without
              seeing your phone number.
            </p>
            <form onSubmit={handleSimulateLostFound} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Select Target QR Tag
                </label>
                <select
                  value={selectedQr?.id || ""}
                  onChange={(e) =>
                    setSelectedQr(qrTags.find((q) => q.id === e.target.value) || null)
                  }
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-xs text-white"
                >
                  {qrTags.map((q) => (
                    <option key={q.id} value={q.id}>
                      {q.label} ({q.code})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Scanner Location (Demo)
                </label>
                <input
                  type="text"
                  value={finderLocation}
                  onChange={(e) => setFinderLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Anonymous Message to Owner
                </label>
                <textarea
                  rows={3}
                  value={finderMessage}
                  onChange={(e) => setFinderMessage(e.target.value)}
                  placeholder="e.g., Found your backpack near Koramangala gate..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-xs text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white inline-flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                Send Masked Relay Message (Demo)
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
            <h2 className="text-base font-semibold text-white">Scan & Lost-Found Activity Log</h2>
            <div className="space-y-3">
              {qrScanLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-white/8 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{log.qrLabel}</span>
                    <Badge variant="info">{log.action}</Badge>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {log.scannerLocation} • {log.timestamp}
                  </p>
                  {log.messagePreview && (
                    <p className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2 mt-1">
                      &ldquo;{log.messagePreview}&rdquo;
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* QR Cards Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {filteredTags.map((qr) => {
              const active = selectedQr?.id === qr.id;
              return (
                <div
                  key={qr.id}
                  onClick={() => setSelectedQr(qr)}
                  className={`cursor-pointer rounded-2xl p-5 border transition-all flex flex-col justify-between gap-4 ${
                    active
                      ? "bg-blue-950/35 border-blue-500/45 shadow-xl"
                      : "surface-card surface-card-hover"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        {qr.type === "Vehicle" ? (
                          <Car className="w-3.5 h-3.5 text-cyan-400" />
                        ) : (
                          <User className="w-3.5 h-3.5 text-blue-400" />
                        )}
                        {qr.type}
                      </span>
                      <Badge variant={qr.status === "Active" ? "safe" : "offline"} dot>
                        {qr.status}
                      </Badge>
                    </div>
                    <h3 className="text-sm font-semibold text-white">{qr.label}</h3>
                    <p className="text-xs font-mono text-cyan-400">{qr.code}</p>
                    <p className="text-xs text-slate-400 line-clamp-2">{qr.emergencyNote}</p>
                  </div>

                  <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs">
                    <span className="text-slate-400">{qr.scansCount} scans</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleQrStatus(qr.id);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
                    >
                      <Power className="w-3 h-3" />
                      {qr.status === "Active" ? "Pause" : "Activate"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live QR Preview & Download */}
          <div className="lg:col-span-5 surface-card rounded-2xl p-6 flex flex-col items-center text-center gap-4">
            {selectedQr ? (
              <>
                <div className="w-full flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <QrCode className="w-4 h-4 text-blue-400" />
                    QR Preview & Export
                  </span>
                  <Badge variant={selectedQr.status === "Active" ? "safe" : "offline"}>
                    {selectedQr.status}
                  </Badge>
                </div>

                <QRGenerator value={selectedQr.code} label={selectedQr.code} sizePx={184} />

                <div className="w-full text-left p-4 rounded-xl bg-slate-950/70 border border-white/8 space-y-2 text-xs">
                  <p className="font-semibold text-white">{selectedQr.label}</p>
                  <p className="text-slate-400">{selectedQr.emergencyNote}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant={selectedQr.anonymousCallEnabled ? "info" : "offline"}>
                      <PhoneOff className="w-3 h-3" />
                      Masked Call {selectedQr.anonymousCallEnabled ? "On" : "Off"}
                    </Badge>
                    <Badge variant={selectedQr.whatsappRelayEnabled ? "safe" : "offline"}>
                      <MessageSquare className="w-3 h-3" />
                      WhatsApp Relay {selectedQr.whatsappRelayEnabled ? "On" : "Off"}
                    </Badge>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-400">Select a QR card to preview and download.</p>
            )}
          </div>
        </div>
      )}

      {/* Create QR Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Generate Smart Safety QR Tag"
        subtitle="Creates a frontend-generated downloadable QR code in your local demo state."
      >
        <form onSubmit={handleCreateQR} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Tag Label</label>
            <input
              type="text"
              required
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="e.g., Honda City (KA-05-AB-1122)"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as QRTag["type"])}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              >
                <option value="Vehicle">Vehicle</option>
                <option value="Personal">Personal</option>
                <option value="Luggage">Luggage</option>
                <option value="Pet">Pet</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Linked Asset</label>
              <input
                type="text"
                required
                value={newLinked}
                onChange={(e) => setNewLinked(e.target.value)}
                placeholder="Plate / Person / Item"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Public Emergency / Finder Note
            </label>
            <textarea
              rows={2}
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Instructions shown when someone scans this QR..."
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="px-4 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white"
            >
              Generate QR Tag
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

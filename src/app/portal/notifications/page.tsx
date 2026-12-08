"use client";

import React, { useState } from "react";
import { Bell, CheckCheck, Sparkles } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function NotificationsPage() {
  const { notifications, setNotifications, pushDemoNotification, showToast } = useDemo();
  const [cat, setCat] = useState<string>("ALL");

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("All Caught Up", "Marked all demo notifications as read.", "success");
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const simulateIncoming = () => {
    pushDemoNotification({
      title: "Geofence Entry — Ananya Mehta",
      message: "Arrived safely at Embassy TechVillage, Bellandur (Simulated alert).",
      category: "Geofence",
      channel: "WhatsApp",
    });
    showToast("Simulated Notification", "New demo alert added to your inbox.", "info");
  };

  const filtered =
    cat === "ALL" ? notifications : notifications.filter((n) => n.category === cat);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Notifications</h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time simulated alerts across Push, WhatsApp, SMS, and IVR channels.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={simulateIncoming}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600/20 border border-blue-500/35 text-blue-300 hover:bg-blue-600/30 text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Simulate Alert
          </button>
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 text-xs font-semibold"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Mark All Read
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["ALL", "SOS", "Geofence", "QR Scan", "Anti-Theft"].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
              cat === c ? "bg-blue-600 text-white" : "bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="surface-card rounded-2xl divide-y divide-white/6">
        {filtered.map((n) => (
          <div
            key={n.id}
            onClick={() => toggleRead(n.id)}
            className={`p-4 flex items-start justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors ${
              !n.read ? "bg-blue-500/[0.04]" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-slate-900 border border-white/8 mt-0.5">
                <Bell className={`w-4 h-4 ${!n.read ? "text-blue-400" : "text-slate-500"}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-white">{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-blue-400" />}
                </div>
                <p className="text-xs text-slate-400 mt-1">{n.message}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant={n.category === "SOS" ? "sos" : "info"}>{n.category}</Badge>
                  <span className="text-[11px] text-slate-500">via {n.channel}</span>
                </div>
              </div>
            </div>
            <span className="text-[11px] font-mono text-slate-500 shrink-0">{n.timestamp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

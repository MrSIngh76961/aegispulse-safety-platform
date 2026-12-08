"use client";

import React, { useState } from "react";
import { BellRing, Send } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminNotificationManagementPage() {
  const { notifications, pushDemoNotification, showToast } = useDemo();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState<"Push" | "WhatsApp" | "SMS" | "IVR">("Push");

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    pushDemoNotification({
      title: title.trim(),
      message: message.trim(),
      category: "System",
      channel,
    });
    setTitle("");
    setMessage("");
    showToast(
      "Simulated Broadcast Queued",
      `Demo ${channel} notification dispatched to Customer Portal.`,
      "success"
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Notification Management</h1>
        <p className="text-sm text-slate-400 mt-1">
          Simulate omnichannel broadcasts across Push, WhatsApp, SMS, and IVR templates.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleBroadcast}
          className="lg:col-span-5 surface-card rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <BellRing className="w-4 h-4 text-violet-400" />
            Dispatch Demo Broadcast
          </h2>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Channel</label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value as typeof channel)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            >
              <option value="Push">Mobile Push</option>
              <option value="WhatsApp">WhatsApp Business Relay</option>
              <option value="SMS">SMS Gateway</option>
              <option value="IVR">Automated IVR Voice</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Alert Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Firmware Security Advisory"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Message</label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write broadcast payload..."
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white inline-flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            Send Demo Broadcast
          </button>
        </form>

        <div className="lg:col-span-7 surface-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Recent Delivery Stream (Demo)</h2>
          <div className="space-y-2.5">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="p-3.5 rounded-xl bg-slate-950/65 border border-white/6 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-semibold text-white">{n.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{n.message}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="info">{n.channel}</Badge>
                  <span className="text-[11px] font-mono text-slate-500">{n.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

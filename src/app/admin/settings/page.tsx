"use client";

import React, { useState } from "react";
import { RotateCcw, Save, Settings } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function AdminProfileSettingsPage() {
  const { showToast, resetDemoState } = useDemo();
  const [name, setName] = useState("Vikramaditya Sen");
  const [email, setEmail] = useState("v.sen@aegispulse.io");
  const [sessionTimeout, setSessionTimeout] = useState("30 minutes");

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-white">Admin Profile & Settings</h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your operator profile, security timeout, and demo prototype state.
        </p>
      </div>

      <div className="surface-card rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <Settings className="w-4 h-4 text-violet-400" />
          Operator Preferences
        </h2>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Operator Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Console Idle Lock
            </label>
            <select
              value={sessionTimeout}
              onChange={(e) => setSessionTimeout(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-sm text-white"
            >
              <option>15 minutes</option>
              <option>30 minutes</option>
              <option>1 hour</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => showToast("Admin Settings Saved (Demo)", "Updated locally.", "success")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
          >
            <Save className="w-4 h-4" />
            Save Profile
          </button>

          <button
            type="button"
            onClick={resetDemoState}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Prototype Data
          </button>
        </div>
      </div>
    </div>
  );
}

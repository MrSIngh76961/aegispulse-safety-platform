"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Battery,
  Bell,
  CreditCard,
  MapPin,
  PhoneCall,
  QrCode,
  Radio,
  Route,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { InteractiveMap } from "@/components/ui/InteractiveMap";
import { customerSafetyActivityChart } from "@/data/mockData";

export default function CustomerDashboardPage() {
  const {
    userProfile,
    updateUserProfile,
    familyMembers,
    emergencyContacts,
    journeys,
    qrTags,
    notifications,
    activeCustomerSosId,
    triggerDemoSOS,
    resolveDemoSOS,
    showToast,
  } = useDemo();

  const toggleLocationSharing = () => {
    const next = !userProfile.locationSharing;
    updateUserProfile({ locationSharing: next });
    showToast(
      next ? "Location Sharing Enabled" : "Location Sharing Paused",
      "Simulated circle visibility updated.",
      next ? "success" : "warning"
    );
  };

  return (
    <div className="space-y-6">
      {/* Welcome & Top Status */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-white tracking-tight">
              Welcome back, {userProfile.name.split(" ")[0]}
            </h1>
            <Badge variant={activeCustomerSosId ? "sos" : "safe"} dot>
              {activeCustomerSosId ? "SOS Demo Active" : "All Systems Protected"}
            </Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Personal safety score{" "}
            <span className="text-emerald-400 font-semibold">{userProfile.safetyScore}/100</span>{" "}
            • {familyMembers.length} family members monitored (Simulated Demo Data)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleLocationSharing}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
              userProfile.locationSharing
                ? "bg-emerald-500/12 border-emerald-500/30 text-emerald-300"
                : "bg-slate-800/70 border-white/10 text-slate-300"
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            Location Sharing: {userProfile.locationSharing ? "ON" : "PAUSED"}
          </button>

          {activeCustomerSosId ? (
            <button
              type="button"
              onClick={() => resolveDemoSOS(activeCustomerSosId, "Resolved")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white shadow-lg transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Resolve Demo SOS
            </button>
          ) : (
            <button
              type="button"
              onClick={() => triggerDemoSOS("Manual SOS")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white shadow-lg shadow-rose-600/30 animate-sos-pulse transition-colors"
            >
              <ShieldAlert className="w-4 h-4" />
              Trigger Demo SOS
            </button>
          )}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Personal Safety Status"
          value={`${userProfile.safetyScore}%`}
          subtext="Crash & SIM-lock verified"
          trend="Nominal"
          icon={ShieldCheck}
          accent="emerald"
        />
        <StatCard
          label="Family Circle"
          value={`${familyMembers.length} Members`}
          subtext={`${familyMembers.filter((m) => m.sharingEnabled).length} sharing live GPS`}
          trend="Online"
          icon={Users}
          accent="blue"
        />
        <StatCard
          label="Active QR Tags"
          value={qrTags.filter((q) => q.status === "Active").length}
          subtext={`${qrTags.reduce((a, b) => a + b.scansCount, 0)} total scans`}
          trend="Masked Relay"
          icon={QrCode}
          accent="cyan"
        />
        <StatCard
          label="Subscription"
          value={userProfile.plan}
          subtext="Renews Dec 01, 2027"
          trend="Active"
          icon={CreditCard}
          accent="violet"
        />
      </div>

      {/* Map Preview + Prominent SOS & Emergency Contacts */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 surface-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                Live Circle Map Preview
              </h2>
              <p className="text-xs text-slate-400">
                Click any member marker or open full Live Tracking for route & geofence details.
              </p>
            </div>
            <Link
              href="/portal/tracking"
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
            >
              Full Map <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <InteractiveMap members={familyMembers} heightClass="h-[320px]" />
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Prominent SOS Card */}
          <div className="rounded-2xl p-5 bg-gradient-to-br from-rose-950/60 via-[#15111c] to-[#0d1424] border border-rose-500/30 flex flex-col items-center text-center gap-3">
            <Badge variant="sos" dot>
              SIMULATED SOS PANEL
            </Badge>
            <button
              type="button"
              onClick={() =>
                activeCustomerSosId
                  ? resolveDemoSOS(activeCustomerSosId, "Resolved")
                  : triggerDemoSOS("Manual SOS")
              }
              className={`w-24 h-24 rounded-full flex flex-col items-center justify-center border-2 transition-transform active:scale-95 ${
                activeCustomerSosId
                  ? "bg-emerald-600/25 border-emerald-400 text-emerald-200"
                  : "bg-rose-600/30 border-rose-400 text-white animate-sos-pulse hover:bg-rose-600/45"
              }`}
            >
              <ShieldAlert className="w-7 h-7 mb-0.5" />
              <span className="text-xs font-bold tracking-wider">
                {activeCustomerSosId ? "RESOLVE" : "SOS"}
              </span>
            </button>
            <p className="text-xs text-slate-300">
              {activeCustomerSosId
                ? `Active Demo Alert ${activeCustomerSosId} — broadcasting simulated coordinates.`
                : `Simulates instant alert to ${emergencyContacts.length} emergency contacts.`}
            </p>
            <Link
              href="/portal/sos"
              className="text-xs font-semibold text-rose-300 hover:text-rose-200"
            >
              Open Full SOS Console →
            </Link>
          </div>

          {/* Emergency Contacts Quick List */}
          <div className="surface-card rounded-2xl p-5 flex-1">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                Emergency Contacts
              </h3>
              <Link href="/portal/contacts" className="text-xs text-blue-400 hover:text-blue-300">
                Manage
              </Link>
            </div>
            <div className="space-y-2.5">
              {emergencyContacts.slice(0, 3).map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-white/6"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{c.name}</p>
                    <p className="text-[11px] text-slate-400">
                      {c.relation} • Tier {c.priority}
                    </p>
                  </div>
                  <Badge variant={c.verified ? "safe" : "caution"}>
                    {c.verified ? "Verified" : "Pending"}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Family Members Overview + Safety Activity Chart */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-white">Family Members Overview</h2>
            <Link href="/portal/family" className="text-xs text-blue-400 hover:text-blue-300">
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {familyMembers.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-950/60 border border-white/6"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ backgroundColor: m.accentColor }}
                  >
                    {m.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{m.name}</p>
                    <p className="text-xs text-slate-400 truncate">{m.locationName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-400 font-mono">
                    <Battery className="w-3.5 h-3.5" />
                    {m.battery}%
                  </span>
                  <Badge variant={m.status} dot>
                    {m.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 surface-card rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                Weekly Safety Score & Activity
              </h2>
              <p className="text-xs text-slate-400">Simulated 7-day driving & commute telemetry</p>
            </div>
            <Link href="/portal/activity" className="text-xs text-blue-400 hover:text-blue-300">
              Timeline →
            </Link>
          </div>
          <div className="h-[220px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={customerSafetyActivityChart}>
                <defs>
                  <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={[85, 100]} stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0b1120",
                    borderColor: "rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="safetyScore"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fill="url(#scoreFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Journeys + Active QR Codes + Recent Notifications */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Route className="w-4 h-4 text-blue-400" />
              Recent Journeys
            </h3>
            <Link href="/portal/journeys" className="text-xs text-blue-400 hover:text-blue-300">
              All
            </Link>
          </div>
          <div className="space-y-2.5">
            {journeys.slice(0, 3).map((j) => (
              <div
                key={j.id}
                className="p-3 rounded-xl bg-slate-950/60 border border-white/6 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{j.memberName}</span>
                  <Badge variant={j.status === "Active" ? "moving" : j.status === "Flagged" ? "caution" : "safe"}>
                    {j.status}
                  </Badge>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  {j.origin} → {j.destination}
                </p>
                <p className="text-[11px] font-mono text-slate-500">
                  {j.distanceKm} km • Avg {j.avgSpeedKmh} km/h
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <QrCode className="w-4 h-4 text-emerald-400" />
              Active QR Codes
            </h3>
            <Link href="/portal/qr" className="text-xs text-blue-400 hover:text-blue-300">
              Manage
            </Link>
          </div>
          <div className="space-y-2.5">
            {qrTags.slice(0, 3).map((q) => (
              <div
                key={q.id}
                className="p-3 rounded-xl bg-slate-950/60 border border-white/6 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white truncate">{q.label}</span>
                  <Badge variant={q.status === "Active" ? "safe" : "caution"}>{q.status}</Badge>
                </div>
                <p className="text-[11px] font-mono text-cyan-400">{q.code}</p>
                <p className="text-[11px] text-slate-500">
                  {q.scansCount} scans • Last: {q.lastScannedAt}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-400" />
              Recent Notifications
            </h3>
            <Link href="/portal/notifications" className="text-xs text-blue-400 hover:text-blue-300">
              Inbox
            </Link>
          </div>
          <div className="space-y-2.5">
            {notifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className="p-3 rounded-xl bg-slate-950/60 border border-white/6 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white truncate">{n.title}</span>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">{n.message}</p>
                <p className="text-[10px] text-slate-500">{n.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

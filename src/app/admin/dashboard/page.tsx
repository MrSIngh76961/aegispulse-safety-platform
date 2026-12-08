"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  Cpu,
  CreditCard,
  MapPin,
  QrCode,
  ShieldAlert,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { InteractiveMap } from "@/components/ui/InteractiveMap";
import { adminEmergencyAnalyticsChart, adminUserGrowthChart } from "@/data/mockData";

export default function AdminDashboardOverviewPage() {
  const { adminUsers, sosIncidents, auditLogs, familyMembers } = useDemo();

  const openSos = sosIncidents.filter(
    (s) => s.status === "Active" || s.status === "Acknowledged" || s.status === "Dispatched"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-white">Operations Dashboard Overview</h1>
            <Badge variant="violet" className="font-mono text-[10px]">
              SIMULATED PLATFORM TELEMETRY
            </Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Platform-wide metrics, emergency response analytics, and live tracking sessions (Demo
            Data).
          </p>
        </div>
      </div>

      {/* 7 Core Platform KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Registered Users"
          value="38,420"
          subtext="33,150 active this month"
          trend="+18.4%"
          icon={Users}
          accent="blue"
        />
        <StatCard
          label="Active Devices"
          value="52,190"
          subtext="Smartphones, GPS & Dashcams"
          trend="+11.2%"
          icon={Cpu}
          accent="cyan"
        />
        <StatCard
          label="Registered QR Codes"
          value="48,210"
          subtext="Vehicle & Personal tags"
          trend="99.4% Active"
          icon={QrCode}
          accent="emerald"
        />
        <StatCard
          label="Subscription Revenue (MRR)"
          value="$112,600"
          subtext="Stripe & Razorpay (Demo)"
          trend="+19.5%"
          icon={CreditCard}
          accent="violet"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Active Users (24h)"
          value="33,150"
          subtext="86.2% daily retention"
          trend="+4.1%"
          icon={Activity}
          accent="emerald"
        />
        <StatCard
          label="Emergency Events (Open)"
          value={openSos}
          subtext={`${sosIncidents.length} total logged incidents`}
          trend="Avg 1.8m SLA"
          icon={ShieldAlert}
          accent="rose"
        />
        <StatCard
          label="Active Tracking Sessions"
          value="4,812"
          subtext="Live family & fleet streams"
          trend="Nominal"
          icon={MapPin}
          accent="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">User Growth & Active Base</h2>
              <p className="text-xs text-slate-400">6-month simulated platform expansion</p>
            </div>
            <Badge variant="info">Demo Analytics</Badge>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adminUserGrowthChart}>
                <defs>
                  <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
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
                  dataKey="users"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#usersGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="active"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fill="url(#activeGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-white">Emergency Analytics (7d)</h2>
            <p className="text-xs text-slate-400">SOS, Crash, SIM Tamper & Geofence triggers</p>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminEmergencyAnalyticsChart}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0b1120",
                    borderColor: "rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="manualSos" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
                <Bar dataKey="simTamper" stackId="a" fill="#f59e0b" />
                <Bar dataKey="geofence" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Geographical Activity Map + Latest SOS */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 surface-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              Geographical Activity Map (Demo)
            </h2>
            <Link href="/admin/tracking" className="text-xs text-violet-400 hover:text-violet-300">
              Full Monitor →
            </Link>
          </div>
          <InteractiveMap
            members={familyMembers}
            heightClass="h-[300px]"
            badgeText="GLOBAL OPS DEMO MAP"
          />
        </div>

        <div className="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Latest SOS Activities</h2>
            <Link
              href="/admin/emergencies"
              className="text-xs text-rose-400 hover:text-rose-300"
            >
              Command Queue →
            </Link>
          </div>
          <div className="space-y-2.5">
            {sosIncidents.slice(0, 4).map((s) => (
              <div
                key={s.id}
                className="p-3 rounded-xl bg-slate-950/65 border border-white/6 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">
                    {s.userName} • {s.triggerType}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{s.location}</p>
                </div>
                <Badge variant={s.status === "Resolved" ? "safe" : "sos"}>{s.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Registrations + Recent System Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="surface-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Recent Registrations</h3>
            <Link href="/admin/users" className="text-xs text-violet-400 hover:text-violet-300">
              All Users →
            </Link>
          </div>
          <div className="space-y-2">
            {adminUsers.slice(0, 4).map((u) => (
              <Link
                key={u.id}
                href={`/admin/users/${u.id}`}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-white/6 hover:border-violet-500/35 transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-white">{u.name}</p>
                  <p className="text-[11px] text-slate-400">
                    {u.city} • {u.plan}
                  </p>
                </div>
                <Badge variant={u.status === "Active" ? "safe" : "caution"}>{u.status}</Badge>
              </Link>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Recent System Activity</h3>
            <Link href="/admin/logs" className="text-xs text-violet-400 hover:text-violet-300">
              Audit Logs →
            </Link>
          </div>
          <div className="space-y-2">
            {auditLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-slate-950/60 border border-white/6 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{log.action}</p>
                  <p className="text-[11px] text-slate-400">
                    {log.actor} ({log.module}) • {log.timestamp}
                  </p>
                </div>
                <Badge
                  variant={
                    log.severity === "Critical"
                      ? "sos"
                      : log.severity === "Warning"
                        ? "caution"
                        : "info"
                  }
                >
                  {log.severity}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

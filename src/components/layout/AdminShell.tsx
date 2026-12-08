"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  BellRing,
  Cpu,
  CreditCard,
  FileText,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Map,
  Menu,
  Package,
  QrCode,
  Radio,
  Receipt,
  Route,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  UserCheck,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

const adminNavGroups = [
  {
    label: "Operations Command",
    items: [
      { href: "/admin/dashboard", label: "Dashboard Overview", icon: LayoutDashboard },
      { href: "/admin/emergencies", label: "Emergency Monitoring", icon: ShieldAlert, urgent: true },
      { href: "/admin/tracking", label: "Live Tracking", icon: Map },
      { href: "/admin/journeys", label: "Journey Monitoring", icon: Route },
    ],
  },
  {
    label: "Customers & Assets",
    items: [
      { href: "/admin/users", label: "User Management", icon: Users },
      { href: "/admin/family", label: "Family Management", icon: UsersRound },
      { href: "/admin/qr", label: "QR Code Management", icon: QrCode },
      { href: "/admin/devices", label: "Device Management", icon: Cpu },
      { href: "/admin/products", label: "Product Management", icon: Package },
    ],
  },
  {
    label: "Revenue & Comms",
    items: [
      { href: "/admin/subscriptions", label: "Subscriptions", icon: CreditCard },
      { href: "/admin/payments", label: "Payment Management", icon: Receipt },
      { href: "/admin/notifications", label: "Notification Center", icon: BellRing },
      { href: "/admin/analytics", label: "Reports & Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Governance & System",
    items: [
      { href: "/admin/admins", label: "Admin Management", icon: UserCheck },
      { href: "/admin/roles", label: "Roles & Permissions", icon: KeyRound },
      { href: "/admin/config", label: "System Config", icon: Sliders },
      { href: "/admin/logs", label: "Activity Logs", icon: FileText },
      { href: "/admin/settings", label: "Profile & Settings", icon: Settings },
    ],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { sosIncidents, setAdminLoggedIn, showToast } = useDemo();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openEmergencies = sosIncidents.filter(
    (s) => s.status === "Active" || s.status === "Acknowledged" || s.status === "Dispatched"
  ).length;

  const handleLogout = () => {
    setAdminLoggedIn(false);
    showToast("Admin Session Closed", "Signed out of Admin Command.", "info");
    router.push("/admin/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#070a14] border-r border-white/8">
      <div className="px-5 py-4 border-b border-white/8 flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Lock className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white tracking-tight block">
              AegisPulse Ops
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-violet-400 block">
              Admin Console
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {adminNavGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href === "/admin/users" && pathname.startsWith("/admin/users/"));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-violet-600/20 text-violet-200 border border-violet-500/30"
                        : item.urgent
                          ? "text-rose-300 hover:bg-rose-500/10"
                          : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active
                            ? "text-violet-400"
                            : item.urgent
                              ? "text-rose-400"
                              : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.href === "/admin/emergencies" && openEmergencies > 0 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {openEmergencies}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-white/8 space-y-2">
        <Link
          href="/portal/dashboard"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            Customer Portal
          </span>
          <span>→</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Admin Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#050811] text-slate-100">
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-white/8 bg-[#070a14]/90 backdrop-blur-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <Badge variant="violet" className="hidden sm:inline-flex font-mono text-[10px]">
              ADMIN DEMO CONSOLE • SIMULATED METRICS
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>All 8 Modules Nominal (Demo)</span>
            </div>
            <Link
              href="/admin/emergencies"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 text-xs font-medium transition-colors"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{openEmergencies} Open Incidents</span>
            </Link>
            <Link
              href="/admin/settings"
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border border-white/10 bg-white/5 hover:border-violet-500/40 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                VS
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-medium text-white leading-none">Vikramaditya S.</p>
                <p className="text-[10px] text-violet-400 mt-0.5">Super Admin</p>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1480px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

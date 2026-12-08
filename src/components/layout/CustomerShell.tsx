"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  Car,
  CreditCard,
  HelpCircle,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  MapPin,
  Menu,
  PhoneCall,
  QrCode,
  Receipt,
  Route,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  User,
  Users,
  X,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

const navGroups = [
  {
    label: "Command Center",
    items: [
      { href: "/portal/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/portal/sos", label: "SOS Emergency", icon: ShieldAlert, urgent: true },
      { href: "/portal/tracking", label: "Live Tracking", icon: MapPin },
      { href: "/portal/journeys", label: "Journey History", icon: Route },
    ],
  },
  {
    label: "Circle & Assets",
    items: [
      { href: "/portal/family", label: "Family Members", icon: Users },
      { href: "/portal/contacts", label: "Emergency Contacts", icon: PhoneCall },
      { href: "/portal/qr", label: "QR Safety Tags", icon: QrCode },
      { href: "/portal/vehicles", label: "Vehicles", icon: Car },
      { href: "/portal/devices", label: "Devices & Anti-Theft", icon: Smartphone },
    ],
  },
  {
    label: "Logs & Billing",
    items: [
      { href: "/portal/activity", label: "Safety Activity", icon: Activity },
      { href: "/portal/notifications", label: "Notifications", icon: Bell },
      { href: "/portal/subscription", label: "Subscription Plans", icon: CreditCard },
      { href: "/portal/payments", label: "Payment History", icon: Receipt },
    ],
  },
  {
    label: "Preferences",
    items: [
      { href: "/portal/profile", label: "My Profile", icon: User },
      { href: "/portal/settings", label: "Settings", icon: Settings },
      { href: "/portal/support", label: "Help & Support", icon: HelpCircle },
    ],
  },
];

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { userProfile, notifications, activeCustomerSosId, setCustomerLoggedIn, showToast } =
    useDemo();
  const [mobileOpen, setMobileOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    setCustomerLoggedIn(false);
    showToast("Signed out of Customer Portal", "Demo session ended.", "info");
    router.push("/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#080d1a] border-r border-white/8">
      <div className="px-5 py-4 border-b border-white/8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white tracking-tight block">
              AegisPulse
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 block">
              Customer Portal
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
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-blue-600/18 text-blue-300 border border-blue-500/25"
                        : item.urgent
                          ? "text-rose-300 hover:bg-rose-500/10"
                          : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active
                            ? "text-blue-400"
                            : item.urgent
                              ? "text-rose-400"
                              : "text-slate-400"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.href === "/portal/notifications" && unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-blue-500/20 text-blue-300">
                        {unreadCount}
                      </span>
                    )}
                    {item.href === "/portal/sos" && activeCustomerSosId && (
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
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
          href="/admin/dashboard"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20 hover:bg-violet-500/20 transition-colors"
        >
          <span className="flex items-center gap-2">
            <LifeBuoy className="w-3.5 h-3.5" />
            Switch to Admin Portal
          </span>
          <span>→</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out (Demo)
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#060913] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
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

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-white/8 bg-[#080d1a]/85 backdrop-blur-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <Badge variant="info" className="hidden sm:inline-flex font-mono text-[10px]">
              FRONTEND PROTOTYPE • DEMO DATA
            </Badge>
            {activeCustomerSosId && (
              <Link href="/portal/sos">
                <Badge variant="sos" dot>
                  SOS ACTIVE ({activeCustomerSosId})
                </Badge>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/portal/sos"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600/20 border border-rose-500/40 text-rose-300 hover:bg-rose-600/30 text-xs font-semibold transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">SOS Panel</span>
            </Link>
            <Link
              href="/portal/notifications"
              className="relative p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-500 text-[10px] font-bold text-white flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Link>
            <Link
              href="/portal/profile"
              className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full border border-white/10 bg-white/5 hover:border-blue-500/40 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
                {userProfile.avatarInitials}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-medium text-white leading-none">{userProfile.name}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{userProfile.plan}</p>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

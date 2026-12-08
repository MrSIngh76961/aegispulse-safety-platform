"use client";

import React from "react";
import { Download } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { adminEmergencyAnalyticsChart, adminUserGrowthChart } from "@/data/mockData";
import { useDemo } from "@/context/DemoContext";
import { Badge } from "@/components/ui/Badge";

export default function AdminAnalyticsPage() {
  const { showToast } = useDemo();

  const handleExportCSV = () => {
    const csv = [
      "Month,TotalUsers,ActiveUsers,RevenueUSD",
      ...adminUserGrowthChart.map((r) => `${r.month},${r.users},${r.active},${r.revenue}`),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aegispulse-demo-analytics.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Demo Report Exported", "Downloaded CSV from simulated analytics.", "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold text-white">Reports & Analytics</h1>
            <Badge variant="violet">DEMO DATA</Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Platform growth, incident breakdown, and downloadable CSV telemetry reports.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white"
        >
          <Download className="w-4 h-4" />
          Export CSV Report
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="surface-card rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-semibold text-white">Subscriber Retention Curve</h2>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={adminUserGrowthChart}>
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
                <Line type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2.5} />
                <Line type="monotone" dataKey="active" stroke="#10b981" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-semibold text-white">Weekly Incident Distribution</h2>
          <div className="h-[280px]">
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
                <Bar dataKey="manualSos" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="crash" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="geofence" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

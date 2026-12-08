"use client";

import React from "react";
import { CreditCard } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { subscriptionPlans, adminUserGrowthChart } from "@/data/mockData";
import { Badge } from "@/components/ui/Badge";

export default function AdminSubscriptionManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Subscription Management</h1>
        <p className="text-sm text-slate-400 mt-1">
          Tier distribution, monthly recurring revenue (MRR), and plan entitlements (Demo).
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {subscriptionPlans.map((p, idx) => {
          const demoCounts = [14200, 12800, 9620, 1800];
          return (
            <div key={p.id} className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{p.name}</span>
                <CreditCard className="w-4 h-4 text-violet-400" />
              </div>
              <p className="text-2xl font-bold text-white">
                {demoCounts[idx].toLocaleString()}{" "}
                <span className="text-xs font-normal text-slate-400">subscribers</span>
              </p>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/6">
                <span>${p.monthlyPrice}/mo</span>
                <Badge variant="info">{p.maxMembers} members max</Badge>
              </div>
            </div>
          );
        })}
      </div>

      <div className="surface-card rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-white">Monthly Recurring Revenue (Demo)</h2>
          <p className="text-xs text-slate-400">USD across all active subscription tiers</p>
        </div>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={adminUserGrowthChart}>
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
              <Bar dataKey="revenue" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

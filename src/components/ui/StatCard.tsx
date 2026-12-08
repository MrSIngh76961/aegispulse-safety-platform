import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  accent?: "blue" | "emerald" | "amber" | "rose" | "cyan" | "violet";
}

const accentStyles = {
  blue: "bg-blue-500/12 text-blue-400 border-blue-500/20",
  emerald: "bg-emerald-500/12 text-emerald-400 border-emerald-500/20",
  amber: "bg-amber-500/12 text-amber-400 border-amber-500/20",
  rose: "bg-rose-500/12 text-rose-400 border-rose-500/20",
  cyan: "bg-cyan-500/12 text-cyan-400 border-cyan-500/20",
  violet: "bg-violet-500/12 text-violet-400 border-violet-500/20",
};

export function StatCard({
  label,
  value,
  subtext,
  trend,
  trendUp = true,
  icon: Icon,
  accent = "blue",
}: StatCardProps) {
  return (
    <div className="surface-card surface-card-hover rounded-xl p-5 flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{label}</p>
          <p className="text-2xl font-semibold text-white mt-1.5 tracking-tight">{value}</p>
        </div>
        <div className={`p-2.5 rounded-lg border ${accentStyles[accent]}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      {(subtext || trend) && (
        <div className="flex items-center justify-between text-xs pt-1 border-t border-white/5">
          <span className="text-slate-400 truncate">{subtext}</span>
          {trend && (
            <span
              className={`font-medium shrink-0 ml-2 ${
                trendUp ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

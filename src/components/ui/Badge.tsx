import React from "react";

type BadgeVariant =
  | "safe"
  | "moving"
  | "caution"
  | "sos"
  | "offline"
  | "info"
  | "violet"
  | "neutral";

const variantClasses: Record<BadgeVariant, string> = {
  safe: "bg-emerald-500/12 text-emerald-400 border-emerald-500/25",
  moving: "bg-cyan-500/12 text-cyan-400 border-cyan-500/25",
  caution: "bg-amber-500/12 text-amber-400 border-amber-500/25",
  sos: "bg-rose-500/15 text-rose-400 border-rose-500/35",
  offline: "bg-slate-500/15 text-slate-400 border-slate-500/25",
  info: "bg-blue-500/12 text-blue-400 border-blue-500/25",
  violet: "bg-violet-500/12 text-violet-400 border-violet-500/25",
  neutral: "bg-white/5 text-slate-300 border-white/10",
};

export function Badge({
  children,
  variant = "neutral",
  dot = false,
  className = "",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantClasses[variant]} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            variant === "sos"
              ? "bg-rose-400 animate-ping"
              : variant === "safe"
                ? "bg-emerald-400"
                : variant === "moving"
                  ? "bg-cyan-400"
                  : variant === "caution"
                    ? "bg-amber-400"
                    : "bg-current"
          }`}
        />
      )}
      {children}
    </span>
  );
}

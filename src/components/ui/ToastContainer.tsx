"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, ShieldAlert, X } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export function ToastContainer() {
  const { toasts, dismissToast } = useDemo();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          const styles =
            toast.variant === "danger"
              ? "border-rose-500/40 bg-rose-950/90 text-rose-100"
              : toast.variant === "success"
                ? "border-emerald-500/40 bg-emerald-950/90 text-emerald-100"
                : toast.variant === "warning"
                  ? "border-amber-500/40 bg-amber-950/90 text-amber-100"
                  : "border-blue-500/40 bg-slate-900/95 text-slate-100";

          const Icon =
            toast.variant === "danger"
              ? ShieldAlert
              : toast.variant === "success"
                ? CheckCircle2
                : toast.variant === "warning"
                  ? AlertTriangle
                  : Info;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className={`pointer-events-auto rounded-xl border p-3.5 shadow-2xl backdrop-blur-xl flex items-start gap-3 ${styles}`}
            >
              <Icon className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold leading-tight">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs opacity-80 mt-1 leading-relaxed">{toast.description}</p>
                )}
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                className="opacity-60 hover:opacity-100 transition-opacity"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

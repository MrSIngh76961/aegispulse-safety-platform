import React from "react";
import { PublicShell } from "@/components/public/PublicShell";

export default function TermsPage() {
  return (
    <PublicShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-6">
        <h1 className="text-3xl font-bold text-white">Terms & Conditions (Prototype Notice)</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          AegisPulse Phase 1 is provided strictly as a frontend UX & product demonstration. SOS
          buttons, live tracking maps, QR masked calling, and subscription switches simulate
          intended workflows and must not be relied upon for real-world emergency dispatch.
        </p>
      </section>
    </PublicShell>
  );
}

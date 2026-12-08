import React from "react";
import { PublicShell } from "@/components/public/PublicShell";

export default function PrivacyPolicyPage() {
  return (
    <PublicShell>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-6">
        <h1 className="text-3xl font-bold text-white">Privacy Policy (Prototype Notice)</h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          This Phase 1 AegisPulse web application is an interactive frontend prototype. No real
          personal data, GPS telemetry, payment credentials, or emergency alerts are transmitted to
          external servers. Any edits made in the Customer or Admin portals are stored locally in
          your browser via <code className="text-cyan-300">localStorage</code> for demonstration.
        </p>
      </section>
    </PublicShell>
  );
}

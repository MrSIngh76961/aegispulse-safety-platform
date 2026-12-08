import React, { Suspense } from "react";
import { CustomerShell } from "@/components/layout/CustomerShell";

export default function CustomerPortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060913]" />}>
      <CustomerShell>{children}</CustomerShell>
    </Suspense>
  );
}

import React from "react";
import { notFound } from "next/navigation";
import { featurePages } from "@/data/publicContent";
import { FeaturePageView } from "@/components/public/FeaturePageView";

export function generateStaticParams() {
  return featurePages.map((f) => ({ slug: f.slug }));
}

export default async function FeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = featurePages.find((f) => f.slug === slug);
  if (!feature) {
    notFound();
  }
  return <FeaturePageView feature={feature} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaView, { areaMetadata } from "../../../components/AreaView";
import { getPlan } from "../../../lib/pageplan";
import { regions } from "../../../lib/regions";

type PageProps = { params: Promise<{ region: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((r) => ({ region: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { region } = await params;
  const plan = getPlan(`/area/${region}`);
  return plan ? areaMetadata(plan) : { robots: { index: false, follow: false } };
}

export default async function RegionPage({ params }: PageProps) {
  const { region } = await params;
  const plan = getPlan(`/area/${region}`);
  if (!plan) notFound();
  return <AreaView p={plan} />;
}

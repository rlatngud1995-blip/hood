import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaView, { areaMetadata } from "../../../../components/AreaView";
import { getPlan } from "../../../../lib/pageplan";
import { getAllDistricts } from "../../../../lib/regions";

type PageProps = { params: Promise<{ region: string; district: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDistricts().map((d) => ({ region: d.regionSlug, district: d.districtSlug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { region, district } = await params;
  const plan = getPlan(`/area/${region}/${district}`);
  return plan ? areaMetadata(plan) : { robots: { index: false, follow: false } };
}

export default async function DistrictPage({ params }: PageProps) {
  const { region, district } = await params;
  const plan = getPlan(`/area/${region}/${district}`);
  if (!plan) notFound();
  return <AreaView p={plan} />;
}

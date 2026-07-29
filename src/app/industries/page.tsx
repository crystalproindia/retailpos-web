import type { Metadata } from "next";
import { buildMetadataWithCms } from "@/lib/seo/metadata";
import { HubPage } from "@/components/landing/HubPage";
import { FreePosInlineCta } from "@/components/marketing/FreePosInlineCta";
import { industries } from "@/data/industries";

export function generateMetadata(): Promise<Metadata> {
  return buildMetadataWithCms("/industries", {
    title: "Retail Industries — Supermarket, Fashion, Pharmacy, Electronics & More",
    description:
      "Industry-specific retail software: supermarkets, grocery, fashion, footwear, electronics, pharmacy, restaurants and jewellery — with vertical workflows built in.",
    path: "/industries",
  });
}

const iconFor = (slug: string) => industries.find((i) => i.slug === slug)?.icon ?? "CircleDot";
const deferred = industries
  .filter((i) => ["furniture", "beauty-cosmetics", "sports-fitness", "wholesale-distribution", "franchise-retail"].includes(i.slug))
  .map((i) => ({ slug: i.slug, name: i.name, description: i.description, icon: i.icon }));

export default function IndustriesIndex() {
  return (
    <>
      <HubPage
        family="industries"
        title="Your vertical's workflows are already built in"
        intro="Batch and expiry for pharmacy, size-colour matrix for fashion, IMEI for electronics, karat billing for jewellery — industry behaviour is a default in RetailPOS, not an add-on."
        deferred={deferred}
        deferredNote="RetailPOS serves these verticals today; their detailed pages are being published next. Ask about your industry in a demo."
        iconFor={iconFor}
      />
      <FreePosInlineCta
        title="Start with the retail workflow closest to your store."
        description="The Free POS page explains supported retail foundations for fashion, grocery, electronics, pharmacy and general retail without inventing client results or unsupported rollout promises."
      />
    </>
  );
}

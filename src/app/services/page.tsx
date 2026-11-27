import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { siteImages } from "@/data/site";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesIntro } from "@/components/services/ServicesIntro";
import { ServiceList } from "@/components/services/ServiceList";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { Process } from "@/components/home/Process";
import { ServicesProjects } from "@/components/services/ServicesProjects";
import { CTA } from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Services | Square Feet Architect",
  description:
    "Architecture, interior design, construction, engineering, project management, and renovation services delivered as a single integrated practice.",
  ...buildPageMetadata({
    title: "Services | Square Feet Architect",
    description:
      "Architecture, interior design, construction, engineering, project management, and renovation services delivered as a single integrated practice.",
    imageUrl: siteImages.services.src,
    imageAlt: siteImages.services.alt,
  }),
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesIntro />
      <ServiceList />
      <ServiceDetail />
      <Process label="How We Work" />
      <ServicesProjects />
      <CTA />
    </>
  );
}

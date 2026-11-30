import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { siteImages } from "@/data/site";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInformation } from "@/components/contact/ContactInformation";
import { ProjectInquiryForm } from "@/components/contact/ProjectInquiryForm";
import { StudioLocation } from "@/components/contact/StudioLocation";

export const metadata: Metadata = {
  title: "Contact | Square Feet Architect",
  description: "Start a conversation with Square Feet Architect. Contact us to discuss your architectural or interior design project.",
  ...buildPageMetadata({
    title: "Contact | Square Feet Architect",
    description: "Start a conversation with Square Feet Architect. Contact us to discuss your architectural or interior design project.",
    imageUrl: siteImages.contact.src,
    imageAlt: siteImages.contact.alt,
  }),
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInformation />
      <ProjectInquiryForm />
      <StudioLocation />
    </>
  );
}
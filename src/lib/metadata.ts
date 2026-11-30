import type { Metadata } from "next";
import { siteImages } from "@/data/site";

interface PageMetaInput {
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
}

/**
 * Builds explicit, complete openGraph and twitter metadata for a page.
 *
 * Required because Next.js fully REPLACES the parent segment's openGraph
 * object — it does NOT merge. Fields not explicitly re-declared here would
 * be silently lost from the root layout's openGraph block (type, locale,
 * siteName etc.).
 *
 * Width and height are intentionally omitted because Unsplash serves images
 * at their native aspect ratio, which we cannot verify at build time.
 * og:image:width / og:image:height are advisory-only; all major platforms
 * render the image without them.
 */
export function buildPageMetadata({
  title,
  description,
  imageUrl = siteImages.hero.src,
  imageAlt = siteImages.hero.alt,
}: PageMetaInput): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Square Feet Architect",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

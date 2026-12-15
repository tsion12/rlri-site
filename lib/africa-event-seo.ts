import type { Metadata } from "next";

const SITE_NAME = "RLRI Africa Program · Real Life Research Institute";
const DEFAULT_OG_IMAGE = {
  url: "/assets/RLRL-AP-Logo.png",
  width: 1600,
  height: 900,
  alt: SITE_NAME,
};

/**
 * Shared metadata for an event detail page: canonical URL plus Open Graph and
 * Twitter cards, built from the page's own title and description.
 */
export function eventDetailMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  /** Social-card image; defaults to the site logo. */
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

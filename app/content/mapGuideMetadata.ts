import type { Metadata } from "next";
import { HERO_IMAGE } from "./trailData";
import { mapGuideCopy, mapGuidePaths, type MapLocale } from "./mapGuide";

export function getMapGuideMetadata(locale: MapLocale): Metadata {
  const { title, desc, h1 } = mapGuideCopy[locale];
  const canonical = mapGuidePaths[locale];

  return {
    title: { absolute: title },
    description: desc,
    alternates: {
      canonical,
      languages: { ...mapGuidePaths, "x-default": mapGuidePaths.fr },
    },
    openGraph: {
      title,
      description: desc,
      url: canonical,
      siteName: "Nietzsche Path",
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      type: "article",
      images: [{ url: HERO_IMAGE, alt: h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: [HERO_IMAGE],
    },
  };
}

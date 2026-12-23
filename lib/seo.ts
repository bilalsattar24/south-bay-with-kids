import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

type SocialInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

/** Open Graph and Twitter tags. Next.js fills `og:image` from `opengraph-image.tsx`. */
export function socialMetadata({
  title,
  description,
  path,
  type = "website",
}: SocialInput): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

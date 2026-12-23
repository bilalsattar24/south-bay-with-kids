import type { Metadata } from "next";
import type { DirectoryCategory, Listing } from "@/lib/directory/types";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { truncateAtWord } from "@/lib/directory/text";

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const socialTitle = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
    },
  };
}

export function directoryIndexMetadata(): Metadata {
  return pageMetadata({
    title: "Kids Directory for Torrance & the South Bay",
    description:
      "A parent-checked directory of kid-friendly businesses in Torrance and the South Bay: indoor playgrounds, swim lessons, dance, dentists, preschools, and more.",
    path: "/directory",
  });
}

export function categoryMetadata(category: DirectoryCategory): Metadata {
  return pageMetadata({
    title: category.title,
    description: category.description,
    path: `/directory/${category.slug}`,
  });
}

function capitalizeSentence(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function endSentence(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function listingMetaDescription(listing: Listing): string {
  const phrase = endSentence(capitalizeSentence(listing.searchPhrase));
  const place = listing.city || "the South Bay";
  const summary = listing.description ? ` ${endSentence(listing.description)}` : "";
  const text = `${phrase} ${listing.name} in ${place}.${summary}`.replace(/\s+/g, " ").trim();
  return truncateAtWord(text, 160);
}

export function listingTitle(listing: Listing): string {
  const place = listing.city || "the South Bay";
  return `${listing.name} in ${place} | ${listing.listingLabel}`;
}

export function listingMetadata(listing: Listing): Metadata {
  return pageMetadata({
    title: listingTitle(listing),
    description: listingMetaDescription(listing),
    path: listing.path,
  });
}

export type Crumb = {
  name: string;
  href: string;
};

export function directoryCrumbs(): Crumb[] {
  return [
    { name: "Home", href: "/" },
    { name: "Directory", href: "/directory" },
  ];
}

export function categoryCrumbs(category: Pick<DirectoryCategory, "name" | "slug">): Crumb[] {
  return [
    ...directoryCrumbs(),
    { name: category.name, href: `/directory/${category.slug}` },
  ];
}

export function listingCrumbs(listing: Listing): Crumb[] {
  return [
    ...categoryCrumbs({ name: listing.categoryName, slug: listing.categorySlug }),
    { name: listing.name, href: listing.path },
  ];
}

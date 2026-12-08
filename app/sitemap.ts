import type { MetadataRoute } from "next";
import { activeListings } from "@/lib/directory/build";
import { getDirectory } from "@/lib/directory/load";
import { getIssues } from "@/lib/issues";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const directory = getDirectory();
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/subscribe"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/directory"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/archive"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.4 },
    { url: absoluteUrl("/get-featured"), changeFrequency: "monthly", priority: 0.5 },
  ];

  for (const category of directory.categories) {
    pages.push({
      url: absoluteUrl(`/directory/${category.slug}`),
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const listing of activeListings(directory)) {
    pages.push({
      url: absoluteUrl(listing.path),
      lastModified: listing.updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const issue of getIssues()) {
    pages.push({
      url: absoluteUrl(issue.href),
      lastModified: issue.date,
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }

  return pages;
}

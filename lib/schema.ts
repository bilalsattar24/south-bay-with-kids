import { issueMetaDescription } from "@/lib/issue-description";
import type { Issue } from "@/lib/issues";
import { absoluteUrl, HOME_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Los Angeles South Bay, named so this is not read as the SF Bay Area. */
export const SOUTH_BAY_AREA_SERVED = [
  {
    "@type": "City",
    name: "Torrance",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Los Angeles County, California",
    },
  },
  {
    "@type": "Place",
    name: "South Bay, Los Angeles, CA",
    containedInPlace: {
      "@type": "City",
      name: "Los Angeles",
    },
  },
  { "@type": "City", name: "Redondo Beach" },
  { "@type": "City", name: "Manhattan Beach" },
  { "@type": "City", name: "Hermosa Beach" },
  { "@type": "City", name: "Palos Verdes" },
  { "@type": "City", name: "El Segundo" },
] as const;

function breadcrumbList(
  crumbs: ReadonlyArray<{ name: string; href: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: HOME_DESCRIPTION,
        areaServed: SOUTH_BAY_AREA_SERVED,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        description: HOME_DESCRIPTION,
        publisher: { "@id": ORGANIZATION_ID },
        areaServed: SOUTH_BAY_AREA_SERVED,
        inLanguage: "en-US",
      },
    ],
  };
}

export function archiveJsonLd(issues: Issue[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl("/archive"),
        name: "Past issues",
        url: absoluteUrl("/archive"),
        description:
          "Past issues of the free weekly email from South Bay with Kids.",
        isPartOf: { "@id": WEBSITE_ID },
        about: {
          "@type": "Place",
          name: "South Bay, Los Angeles, CA",
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: issues.length,
          itemListElement: issues.map((issue, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(issue.href),
            name: issue.title,
          })),
        },
      },
      breadcrumbList([
        { name: "Home", href: "/" },
        { name: "Archive", href: "/archive" },
      ]),
    ],
  };
}

export function issueJsonLd(issue: Issue) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: issue.title,
        description: issueMetaDescription(issue),
        datePublished: issue.date,
        dateModified: issue.last_checked_at ?? issue.date,
        mainEntityOfPage: absoluteUrl(issue.href),
        url: absoluteUrl(issue.href),
        author: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: SITE_NAME,
        },
        publisher: {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: SITE_NAME,
        },
        about: {
          "@type": "Place",
          name: "South Bay, Los Angeles, CA",
        },
      },
      breadcrumbList([
        { name: "Home", href: "/" },
        { name: "Archive", href: "/archive" },
        { name: issue.title, href: issue.href },
      ]),
    ],
  };
}

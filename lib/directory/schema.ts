import type { Listing } from "@/lib/directory/types";
import type { Crumb } from "@/lib/directory/seo";
import { absoluteUrl } from "@/lib/site";

function breadcrumbList(crumbs: Crumb[]) {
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

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    ...breadcrumbList(crumbs),
  };
}

export function categoryJsonLd(name: string, listings: Listing[], crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name,
        numberOfItems: listings.length,
        itemListElement: listings.map((listing, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: listing.name,
          url: absoluteUrl(listing.path),
        })),
      },
      breadcrumbList(crumbs),
    ],
  };
}

export function listingJsonLd(listing: Listing, crumbs: Crumb[]) {
  const business: Record<string, unknown> = {
    "@type": listing.schemaType,
    "@id": absoluteUrl(listing.path),
    name: listing.name,
    url: listing.website || absoluteUrl(listing.path),
    address: {
      "@type": "PostalAddress",
      streetAddress: listing.streetAddress,
      addressLocality: listing.city,
      addressRegion: listing.region,
      postalCode: listing.postalCode,
      addressCountry: "US",
    },
  };
  if (listing.phone) business.telephone = listing.phone;
  if (listing.description) business.description = listing.description;
  if (listing.featured && listing.photos.length > 0) business.image = listing.photos;
  if (listing.featured && listing.deals.length > 0) {
    business.makesOffer = listing.deals.map((text) => ({
      "@type": "Offer",
      description: text,
    }));
  }

  return {
    "@context": "https://schema.org",
    "@graph": [business, breadcrumbList(crumbs)],
  };
}

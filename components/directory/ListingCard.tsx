import Link from "next/link";
import { FeaturedBadge } from "@/components/directory/FeaturedBadge";
import { TrackedListingLink } from "@/components/TrackedListingLink";
import type { Listing } from "@/lib/directory/types";
import { phoneHref, websiteLabel } from "@/lib/directory/text";

const linkClass =
  "inline-flex min-h-11 items-center text-clay hover:text-clay-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay/40";

export function ListingCard({ listing }: { listing: Listing }) {
  const phone = phoneHref(listing.phone);

  return (
    <article
      className={
        listing.featured
          ? "rounded-2xl border border-clay/40 bg-white px-5 py-6"
          : "rounded-2xl border border-line bg-white/70 px-5 py-6"
      }
    >
      {listing.featured ? <FeaturedBadge /> : null}
      <h2 className={`${listing.featured ? "mt-3" : ""} font-display text-2xl tracking-tight text-ink`}>
        <Link href={listing.path} className="hover:text-clay">
          {listing.name}
        </Link>
      </h2>
      {listing.description ? (
        <p className="mt-2 leading-relaxed text-ink-soft">{listing.description}</p>
      ) : null}
      <p className="mt-3 text-ink">{listing.address}</p>
      <div className="mt-2 flex flex-col">
        {phone ? (
          <TrackedListingLink
            href={phone}
            businessName={listing.name}
            category={listing.categoryName}
            linkType="phone"
            className={linkClass}
          >
            {listing.phone}
          </TrackedListingLink>
        ) : null}
        {listing.website ? (
          <TrackedListingLink
            href={listing.website}
            businessName={listing.name}
            category={listing.categoryName}
            linkType="website"
            className={linkClass}
          >
            {websiteLabel(listing.website)}
          </TrackedListingLink>
        ) : null}
      </div>
    </article>
  );
}

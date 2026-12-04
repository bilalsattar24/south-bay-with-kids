import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/directory/Breadcrumbs";
import { FeaturedBadge } from "@/components/directory/FeaturedBadge";
import { JsonLd } from "@/components/directory/JsonLd";
import { NewsletterSignup } from "@/components/directory/NewsletterSignup";
import { TrackedListingLink } from "@/components/TrackedListingLink";
import { findListing } from "@/lib/directory/build";
import { getDirectory } from "@/lib/directory/load";
import { listingJsonLd } from "@/lib/directory/schema";
import { listingCrumbs, listingMetadata } from "@/lib/directory/seo";
import { directionsUrl, mapEmbedUrl, phoneHref, websiteLabel } from "@/lib/directory/text";

type ListingPageProps = {
  params: Promise<{ category: string; business: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getDirectory().listings.map((listing) => ({
    category: listing.categorySlug,
    business: listing.slug,
  }));
}

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const { category, business } = await params;
  const listing = findListing(getDirectory(), category, business);
  if (!listing || listing.status === "removed") return { title: "Directory" };
  return listingMetadata(listing);
}

const linkClass =
  "inline-flex min-h-11 items-center text-clay hover:text-clay-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay/40";

export default async function ListingPage({ params }: ListingPageProps) {
  const { category, business } = await params;
  const listing = findListing(getDirectory(), category, business);
  if (!listing) notFound();
  if (listing.status === "removed") {
    permanentRedirect(`/directory/${listing.categorySlug}`);
  }

  const crumbs = listingCrumbs(listing);
  const phone = phoneHref(listing.phone);
  const showGallery = listing.featured && listing.photos.length > 0;
  const showDeals = listing.featured && listing.deals.length > 0;
  const showExtended = listing.featured && listing.extendedDescription.length > 0;

  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <JsonLd data={listingJsonLd(listing, crumbs)} />
      <Breadcrumbs items={crumbs} />
      <p className="mt-6">
        <Link
          href={`/directory/${listing.categorySlug}`}
          className="text-sm font-medium tracking-wide text-clay hover:text-clay-deep"
        >
          {listing.categoryName}
        </Link>
      </p>
      {listing.featured ? (
        <div className="mt-3">
          <FeaturedBadge />
        </div>
      ) : null}
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">{listing.name}</h1>
      {listing.description ? (
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{listing.description}</p>
      ) : null}
      {showExtended ? (
        <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">
          {listing.extendedDescription.split(/\n\n+/).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      <dl className="mt-8 space-y-4">
        <div>
          <dt className="text-sm font-medium text-ink-soft">Address</dt>
          <dd className="mt-0.5 leading-relaxed text-ink">{listing.address}</dd>
        </div>
        {phone ? (
          <div>
            <dt className="text-sm font-medium text-ink-soft">Phone</dt>
            <dd>
              <TrackedListingLink
                href={phone}
                businessName={listing.name}
                category={listing.categoryName}
                linkType="phone"
                className={linkClass}
              >
                {listing.phone}
              </TrackedListingLink>
            </dd>
          </div>
        ) : null}
        {listing.website ? (
          <div>
            <dt className="text-sm font-medium text-ink-soft">Website</dt>
            <dd>
              <TrackedListingLink
                href={listing.website}
                businessName={listing.name}
                category={listing.categoryName}
                linkType="website"
                className={linkClass}
              >
                {websiteLabel(listing.website)}
              </TrackedListingLink>
            </dd>
          </div>
        ) : null}
        {listing.hours ? (
          <div>
            <dt className="text-sm font-medium text-ink-soft">Hours</dt>
            <dd className="mt-0.5 leading-relaxed text-ink">{listing.hours}</dd>
          </div>
        ) : null}
      </dl>

      {showDeals ? (
        <section className="mt-8" aria-labelledby="listing-deals">
          <h2 id="listing-deals" className="font-display text-2xl tracking-tight text-ink">
            Deals
          </h2>
          <ul className="mt-3 space-y-2">
            {listing.deals.map((deal) => (
              <li
                key={deal}
                className="rounded-xl border border-line bg-white/70 px-4 py-3 text-ink"
              >
                {deal}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {showGallery ? (
        <section className="mt-8" aria-labelledby="listing-photos">
          <h2 id="listing-photos" className="font-display text-2xl tracking-tight text-ink">
            Photos
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            {listing.photos.map((src, index) => (
              <li key={src} className="overflow-hidden rounded-xl border border-line bg-white">
                {/* Business photo hosts are not known ahead of time. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${listing.name} photo ${index + 1}`}
                  className="h-40 w-full object-cover"
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-8" aria-labelledby="listing-map">
        <h2 id="listing-map" className="font-display text-2xl tracking-tight text-ink">
          Map
        </h2>
        <iframe
          title={`Map of ${listing.name}`}
          src={mapEmbedUrl(listing.address)}
          className="mt-3 h-64 w-full rounded-2xl border border-line"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <p className="mt-3">
          <a
            href={directionsUrl(listing.address)}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Get directions
          </a>
        </p>
      </section>

      <div className="mt-12">
        <NewsletterSignup formLocation="directory_listing" />
      </div>
    </main>
  );
}

import Link from "next/link";
import { Breadcrumbs } from "@/components/directory/Breadcrumbs";
import { DirectorySearch } from "@/components/directory/DirectorySearch";
import { FeaturedBadge } from "@/components/directory/FeaturedBadge";
import { JsonLd } from "@/components/directory/JsonLd";
import { NewsletterSignup } from "@/components/directory/NewsletterSignup";
import {
  activeListings,
  featuredStrip,
  toSearchEntry,
} from "@/lib/directory/build";
import { getDirectory } from "@/lib/directory/load";
import { breadcrumbJsonLd } from "@/lib/directory/schema";
import { directoryCrumbs, directoryIndexMetadata } from "@/lib/directory/seo";
import { FEATURED_MONTHLY_DOLLARS, FEATURED_SPOTS_PER_CATEGORY } from "@/lib/featured-inquiry";

export const metadata = directoryIndexMetadata();

function firstSentence(text: string): string {
  const match = text.match(/^[\s\S]*?[.!?](?=\s|$)/);
  return match ? match[0].trim() : text;
}

export default function DirectoryPage() {
  const directory = getDirectory();
  const listings = activeListings(directory);
  const featured = featuredStrip(directory);
  const crumbs = directoryCrumbs();

  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <p className="mt-6 text-sm font-medium tracking-wide text-clay">Directory</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Kid-friendly businesses in the South Bay
      </h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
        <p>
          A checked list of places South Bay parents actually use, starting in
          Torrance and reaching the beach cities, Palos Verdes, and San Pedro
          when the trip is worth it. {listings.length} businesses across{" "}
          {directory.categories.length} categories.
        </p>
        <p>
          Basic listings are free and alphabetical inside each category. When a
          category has featured businesses, those two spots sit at the top.
        </p>
      </div>

      <aside className="mt-6 rounded-2xl border border-line bg-white/60 px-5 py-4">
        <p className="text-sm leading-relaxed text-ink-soft">
          Own a business in this directory? A featured spot is ${FEATURED_MONTHLY_DOLLARS} a
          month, and a category holds {FEATURED_SPOTS_PER_CATEGORY}.
        </p>
        <p className="mt-2">
          <Link
            href="/get-featured"
            className="inline-flex min-h-11 items-center text-sm font-medium text-clay hover:text-clay-deep"
          >
            Get featured
          </Link>
        </p>
      </aside>

      <div className="mt-8">
        <NewsletterSignup formLocation="directory_index" />
      </div>

      <div className="mt-10">
        <DirectorySearch listings={listings.map(toSearchEntry)} />
      </div>

      {featured.length > 0 ? (
        <section className="mt-10" aria-labelledby="featured-this-week">
          <h2
            id="featured-this-week"
            className="font-display text-3xl tracking-tight text-ink"
          >
            Featured this week
          </h2>
          <ul className="mt-4 space-y-3">
            {featured.map((listing) => (
              <li
                key={listing.path}
                className="rounded-2xl border border-clay/40 bg-white px-5 py-4"
              >
                <FeaturedBadge />
                <p className="mt-3 font-display text-2xl text-ink">
                  <Link href={listing.path} className="hover:text-clay">
                    {listing.name}
                  </Link>
                </p>
                <p className="mt-1 text-sm text-ink-soft">{listing.categoryName}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <h2 className="mt-12 font-display text-3xl tracking-tight text-ink">
        Categories
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {directory.categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/directory/${category.slug}`}
              className="block h-full rounded-2xl border border-line bg-white/70 px-5 py-5 hover:border-clay/40"
            >
              <h3 className="font-display text-xl tracking-tight text-ink">
                {category.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-clay">
                {category.count} {category.count === 1 ? "business" : "businesses"}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {firstSentence(category.intro[0] ?? "")}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <NewsletterSignup formLocation="directory_index" />
      </div>
    </main>
  );
}

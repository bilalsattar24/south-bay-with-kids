import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/directory/Breadcrumbs";
import { JsonLd } from "@/components/directory/JsonLd";
import { ListingCard } from "@/components/directory/ListingCard";
import { NewsletterSignup } from "@/components/directory/NewsletterSignup";
import { listingsForCategory, orderedCategoryListings } from "@/lib/directory/build";
import { getDirectory } from "@/lib/directory/load";
import { categoryJsonLd } from "@/lib/directory/schema";
import { categoryCrumbs, categoryMetadata } from "@/lib/directory/seo";
import { slugify } from "@/lib/directory/text";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getDirectory().categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getDirectory().categories.find((item) => item.slug === slug);
  if (!category) return { title: "Directory" };
  return categoryMetadata(category);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const directory = getDirectory();
  const category = directory.categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const lists = listingsForCategory(directory, category.slug);
  const ordered = orderedCategoryListings(lists);
  const crumbs = categoryCrumbs(category);

  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={categoryJsonLd(
          `${category.name} in the South Bay`,
          ordered,
          crumbs,
        )}
      />
      <Breadcrumbs items={crumbs} />
      <p className="mt-6 text-sm font-medium tracking-wide text-clay">Directory</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">
        {category.name}
      </h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
        {category.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        {category.count} {category.count === 1 ? "business" : "businesses"}.
        Featured spots, when a business has one, sit above the alphabetical list.{" "}
        <Link href="/get-featured" className="font-medium text-clay hover:text-clay-deep">
          Get featured.
        </Link>
      </p>

      {(category.sections ?? []).map((section) => {
        const headingId = slugify(section.heading);
        return (
          <section key={section.heading} className="mt-10" aria-labelledby={headingId}>
            <h2
              id={headingId}
              className="font-display text-3xl tracking-tight text-ink"
            >
              {section.heading}
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        );
      })}

      {lists.featured.length > 0 ? (
        <section className="mt-10" aria-labelledby="featured-listings">
          <h2
            id="featured-listings"
            className="font-display text-3xl tracking-tight text-ink"
          >
            Featured
          </h2>
          <div className="mt-4 space-y-4">
            {lists.featured.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-10" aria-labelledby="all-listings">
        <h2 id="all-listings" className="font-display text-3xl tracking-tight text-ink">
          {lists.featured.length > 0 ? "All listings" : "Listings"}
        </h2>
        {lists.basic.length === 0 ? (
          <p className="mt-4 text-ink-soft">No listings in this category right now.</p>
        ) : (
          <div className="mt-4 space-y-4">
            {lists.basic.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <div className="mt-12">
        <NewsletterSignup formLocation="directory_category" />
      </div>
    </main>
  );
}

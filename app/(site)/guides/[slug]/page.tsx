import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsletterSignup } from "@/components/directory/NewsletterSignup";
import { GuideListing } from "@/components/guides/GuideListing";
import { getDirectory } from "@/lib/directory/load";
import { GUIDES, guideBySlug } from "@/lib/guides";
import { pageMetadata } from "@/lib/page-metadata";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return { title: "Guide" };
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: guide.path,
  });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const listings = getDirectory().listings;
  const venues = guide.venues
    .map((venue) => {
      const listing = listings.find(
        (item) => item.slug === venue.listingSlug && item.status === "active",
      );
      return listing ? { listing, note: venue.note } : null;
    })
    .filter((item): item is { listing: (typeof listings)[number]; note: string } =>
      Boolean(item),
    );

  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-medium tracking-wide text-clay">
        <Link href="/guides" className="hover:text-clay-deep">
          Guides
        </Link>
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">
        {guide.heading}
      </h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
        {guide.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {venues.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight text-ink">
            Places in the directory
          </h2>
          <div className="mt-6 space-y-4">
            {venues.map(({ listing, note }) => (
              <GuideListing key={listing.slug} listing={listing} note={note} />
            ))}
          </div>
        </section>
      ) : null}

      {guide.places.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight text-ink">
            Places from past issues
          </h2>
          <ul className="mt-6 space-y-4">
            {guide.places.map((place) => (
              <li
                key={place.name}
                className="rounded-2xl border border-line bg-white/70 px-5 py-5"
              >
                <h3 className="font-display text-2xl tracking-tight text-ink">
                  {place.name}
                </h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {place.city}
                  {place.address ? ` · ${place.address}` : ""}
                </p>
                <p className="mt-2 leading-relaxed text-ink-soft">{place.note}</p>
                <p className="mt-2 text-sm text-ink-soft">{place.source}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {guide.links.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-tight text-ink">
            Related pages
          </h2>
          <ul className="mt-6 space-y-4">
            {guide.links.map((link) => (
              <li key={link.href}>
                {link.href.startsWith("http") ? (
                  <a
                    href={link.href}
                    className="font-medium text-clay hover:text-clay-deep"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="font-medium text-clay hover:text-clay-deep"
                  >
                    {link.label}
                  </Link>
                )}
                <p className="mt-1 leading-relaxed text-ink-soft">{link.note}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {guide.closing.length > 0 ? (
        <div className="mt-10 space-y-4 text-lg leading-relaxed text-ink-soft">
          {guide.closing.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      <div className="mt-12">
        <NewsletterSignup formLocation="guide" />
      </div>
    </main>
  );
}

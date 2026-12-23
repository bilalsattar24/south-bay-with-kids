import Link from "next/link";
import type { RelatedLink } from "@/lib/related";

export function RelatedBlock({
  venues,
  guides,
}: {
  venues: readonly RelatedLink[];
  guides: readonly RelatedLink[];
}) {
  if (venues.length === 0 && guides.length === 0) return null;

  return (
    <section className="mt-12" aria-labelledby="related-guides-venues">
      <h2
        id="related-guides-venues"
        className="font-display text-3xl tracking-tight text-ink"
      >
        Related guides & venues
      </h2>
      <p className="mt-3 leading-relaxed text-ink-soft">
        A short list from this issue, not every place we have ever mentioned.
      </p>
      {guides.length > 0 ? (
        <ul className="mt-5 space-y-2">
          {guides.map((guide) => (
            <li key={guide.href}>
              <Link href={guide.href} className="text-clay hover:text-clay-deep">
                {guide.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {venues.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {venues.map((venue) => (
            <li key={venue.href}>
              <Link href={venue.href} className="text-clay hover:text-clay-deep">
                {venue.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-4 text-sm">
        <Link href="/guides" className="text-clay hover:text-clay-deep">
          All guides
        </Link>
      </p>
    </section>
  );
}

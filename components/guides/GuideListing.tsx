import Link from "next/link";
import type { Listing } from "@/lib/directory/types";

export function GuideListing({
  listing,
  note,
}: {
  listing: Listing;
  note: string;
}) {
  return (
    <article className="rounded-2xl border border-line bg-white/70 px-5 py-5">
      <p className="text-sm font-medium tracking-wide text-clay">
        {listing.categoryName}
      </p>
      <h3 className="mt-2 font-display text-2xl tracking-tight text-ink">
        <Link href={listing.path} className="hover:text-clay">
          {listing.name}
        </Link>
      </h3>
      <p className="mt-2 leading-relaxed text-ink-soft">{note}</p>
      <p className="mt-3 text-sm text-ink-soft">
        {listing.address}
        {listing.hours ? ` · ${listing.hours}` : ""}
      </p>
    </article>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import type { SearchEntry } from "@/lib/directory/types";

export function DirectorySearch({ listings }: { listings: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const matches =
    needle.length === 0
      ? []
      : listings.filter((listing) =>
          [listing.name, listing.categoryName, listing.city, listing.description]
            .join(" ")
            .toLowerCase()
            .includes(needle),
        );

  return (
    <div>
      <label htmlFor="directory-search" className="text-sm font-medium text-ink">
        Search the directory
      </label>
      <input
        id="directory-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Name, city, or category"
        className="mt-2 h-12 w-full rounded-xl border border-line bg-white/80 px-4 text-base text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-clay/40"
      />
      {needle.length > 0 ? (
        <div className="mt-4" aria-live="polite">
          {matches.length === 0 ? (
            <p className="text-sm text-ink-soft">No businesses match that search.</p>
          ) : (
            <ul className="divide-y divide-line rounded-2xl border border-line bg-white/70">
              {matches.map((listing) => (
                <li key={listing.path}>
                  <Link
                    href={listing.path}
                    className="block px-4 py-3 hover:bg-paper-deep/60"
                  >
                    <span className="font-medium text-ink">{listing.name}</span>
                    <span className="mt-0.5 block text-sm text-ink-soft">
                      {listing.categoryName}
                      {listing.city ? ` · ${listing.city}` : ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">
          Search {listings.length} businesses, or browse a category below.
        </p>
      )}
    </div>
  );
}

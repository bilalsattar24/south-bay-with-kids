import type { Listing } from "@/lib/directory/types";
import { normalizeName, streetKey } from "@/lib/directory/text";

const STOP = new Set(["the", "of", "and", "at", "for", "a", "an", "in"]);

function includesPhrase(haystack: string, phrase: string): boolean {
  if (!phrase) return false;
  return ` ${haystack} `.includes(` ${phrase} `);
}

export function namesMatch(venueRaw: string, listingRaw: string): boolean {
  const venue = normalizeName(venueRaw);
  const listing = normalizeName(listingRaw);
  if (!venue || !listing) return false;
  if (venue === listing) return true;
  if (listing.length >= 8 && includesPhrase(venue, listing)) return true;

  const venueWords = venue.split(" ");
  const listingWords = listing.split(" ");
  if (venueWords.length >= 2 && listing.startsWith(`${venue} `)) return true;
  if (venueWords.length < 2 || listingWords.length < 2) return false;

  const head = listingWords.slice(0, 2).join(" ");
  if (!includesPhrase(venue, head)) return false;
  const listingContent = new Set(listingWords.filter((word) => !STOP.has(word)));
  const venueContent = venueWords.filter((word) => !STOP.has(word));
  if (venueContent.length < 2) return false;
  return venueContent.every((word) => listingContent.has(word));
}

function uniqueByAddress<T extends { address: string }>(
  listings: readonly T[],
  address: string | null | undefined,
): T | null {
  if (!address) return null;
  const key = streetKey(address);
  if (!key) return null;
  const hits = listings.filter((listing) => streetKey(listing.address) === key);
  return hits.length === 1 ? hits[0] : null;
}

/**
 * Links an issue pick to a directory listing when the venue name or street
 * address matches one business. Ambiguous matches stay unlinked.
 */
export function findListingForPlace<T extends Pick<Listing, "name" | "address" | "status">>(
  listings: readonly T[],
  place: { venueName?: string | null; address?: string | null },
): T | null {
  const active = listings.filter((listing) => listing.status === "active");
  const texts = [place.venueName, place.address].filter(
    (value): value is string => Boolean(value && value.trim()),
  );
  const nameHits: T[] = [];
  for (const listing of active) {
    if (texts.some((text) => namesMatch(text, listing.name))) nameHits.push(listing);
  }
  if (nameHits.length === 1) return nameHits[0];
  if (nameHits.length > 1) return uniqueByAddress(nameHits, place.address);
  return uniqueByAddress(active, place.address);
}

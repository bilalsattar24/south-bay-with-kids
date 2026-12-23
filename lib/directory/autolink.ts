import { namesMatch } from "@/lib/directory/match";
import { normalizeName } from "@/lib/directory/text";
import type { Listing } from "@/lib/directory/types";

export type TextPart =
  | { type: "text"; value: string }
  | { type: "link"; value: string; href: string };

const LISTING_ALIASES: Record<string, readonly string[]> = {
  "cabrillo-marine-aquarium": [
    "Cabrillo Marine Aquarium",
    "Cabrillo Marine",
  ],
  "madrona-marsh-preserve-and-nature-center": [
    "Madrona Marsh Preserve and Nature Center",
    "Madrona Marsh Nature Center",
    "Madrona Marsh",
  ],
  "western-museum-of-flight": ["Western Museum of Flight"],
  "battleship-iowa-museum": ["Battleship IOWA Museum", "Battleship Iowa"],
};

const PROTECTED =
  /(\[[^\]]+\]\([^)]+\)|<a\b[^>]*>[\s\S]*?<\/a>|https?:\/\/[^\s<]+)/gi;

type Phrase = {
  phrase: string;
  href: string;
  normalized: string;
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function listingPhrases(listings: readonly Listing[]): Phrase[] {
  const phrases: Phrase[] = [];
  for (const listing of listings) {
    if (listing.status !== "active") continue;
    const names = new Set<string>([listing.name, ...(LISTING_ALIASES[listing.slug] ?? [])]);
    for (const phrase of names) {
      const trimmed = phrase.trim();
      if (trimmed.length < 4) continue;
      phrases.push({
        phrase: trimmed,
        href: listing.path,
        normalized: normalizeName(trimmed),
      });
    }
  }
  return phrases.sort((a, b) => b.phrase.length - a.phrase.length);
}

function splitProtected(text: string): { protected: boolean; value: string }[] {
  const parts: { protected: boolean; value: string }[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(PROTECTED)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push({ protected: false, value: text.slice(lastIndex, index) });
    }
    parts.push({ protected: true, value: match[0] });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push({ protected: false, value: text.slice(lastIndex) });
  }
  return parts.length > 0 ? parts : [{ protected: false, value: text }];
}

function linkPlainText(text: string, phrases: readonly Phrase[]): TextPart[] {
  if (!text) return [];
  if (phrases.length === 0) return [{ type: "text", value: text }];

  const pattern = new RegExp(
    `(?<![A-Za-z0-9])(${phrases.map((item) => escapeRegExp(item.phrase)).join("|")})(?![A-Za-z0-9])`,
    "gi",
  );

  const parts: TextPart[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    const value = match[0];
    const phrase = phrases.find(
      (item) => item.normalized === normalizeName(value),
    );
    if (!phrase) continue;
    if (index > lastIndex) {
      parts.push({ type: "text", value: text.slice(lastIndex, index) });
    }
    parts.push({ type: "link", value, href: phrase.href });
    lastIndex = index + value.length;
  }
  if (lastIndex < text.length) {
    parts.push({ type: "text", value: text.slice(lastIndex) });
  }
  return parts.length > 0 ? parts : [{ type: "text", value: text }];
}

/**
 * Turns directory venue names in issue copy into `/directory/...` links.
 * Existing markdown links, HTML anchors, and bare URLs stay untouched.
 */
export function linkVenueMentions(
  text: string,
  listings: readonly Listing[],
): TextPart[] {
  const phrases = listingPhrases(listings);
  const parts: TextPart[] = [];
  for (const chunk of splitProtected(text)) {
    if (chunk.protected) {
      parts.push({ type: "text", value: chunk.value });
      continue;
    }
    parts.push(...linkPlainText(chunk.value, phrases));
  }
  return parts;
}

export function listingMentionedInText(
  text: string,
  listing: Pick<Listing, "name" | "slug">,
): boolean {
  const haystack = normalizeName(text);
  if (!haystack) return false;
  const names = [listing.name, ...(LISTING_ALIASES[listing.slug] ?? [])];
  return names.some((name) => {
    const needle = normalizeName(name);
    return needle.length >= 4 && ` ${haystack} `.includes(` ${needle} `);
  });
}

export function findMentionedListings(
  text: string,
  listings: readonly Listing[],
): Listing[] {
  return listings.filter(
    (listing) =>
      listing.status === "active" &&
      (listingMentionedInText(text, listing) || namesMatch(text, listing.name)),
  );
}

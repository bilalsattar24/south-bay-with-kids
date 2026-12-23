import { findMentionedListings } from "@/lib/directory/autolink";
import { findListingForPlace } from "@/lib/directory/match";
import type { Listing } from "@/lib/directory/types";
import { GUIDES, type Guide } from "@/lib/guides";
import type { Issue } from "@/lib/issues";

const MAX_VENUES = 4;
const MAX_GUIDES = 2;

export type RelatedLink = {
  href: string;
  label: string;
};

function issueText(issue: Issue): string {
  return [
    issue.title,
    issue.intro,
    ...issue.picks.flatMap((pick) => [
      pick.name,
      pick.venue_name ?? "",
      pick.address ?? "",
      pick.why ?? "",
    ]),
  ].join(" ");
}

function uniqueListings(listings: Listing[]): Listing[] {
  const seen = new Set<string>();
  const unique: Listing[] = [];
  for (const listing of listings) {
    if (seen.has(listing.slug)) continue;
    seen.add(listing.slug);
    unique.push(listing);
  }
  return unique;
}

export function relatedVenuesForIssue(
  issue: Issue,
  listings: readonly Listing[],
): RelatedLink[] {
  const matched: Listing[] = [];
  for (const pick of issue.picks) {
    const listing = findListingForPlace(listings, {
      venueName: pick.venue_name,
      address: pick.address,
    });
    if (listing) matched.push(listing);
  }
  matched.push(...findMentionedListings(issueText(issue), listings));
  return uniqueListings(matched)
    .slice(0, MAX_VENUES)
    .map((listing) => ({ href: listing.path, label: listing.name }));
}

function guideScore(guide: Guide, issue: Issue, text: string): number {
  const lower = text.toLowerCase();
  let score = 0;
  if (guide.slug === "free-things-to-do-with-kids-south-bay") {
    if (issue.picks.some((pick) => pick.cost_kind === "free" || pick.section === "free-this-week")) {
      score += 2;
    }
  }
  if (guide.slug === "rainy-day-indoor-play-south-bay") {
    if (/\bindoor\b|\blibrary\b|\brain\b|\bmall\b|\bmuseum\b/.test(lower)) score += 2;
  }
  if (guide.slug === "summer-camps-south-bay") {
    if (/\bcamps\b|\bsummer camp\b/.test(lower)) score += 3;
  }
  return score;
}

export function relatedGuidesForIssue(issue: Issue): RelatedLink[] {
  const text = issueText(issue);
  return GUIDES.map((guide) => ({ guide, score: guideScore(guide, issue, text) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.guide.slug.localeCompare(b.guide.slug))
    .slice(0, MAX_GUIDES)
    .map(({ guide }) => ({ href: guide.path, label: guide.heading }));
}

export function relatedForIssue(
  issue: Issue,
  listings: readonly Listing[],
): { venues: RelatedLink[]; guides: RelatedLink[] } {
  return {
    venues: relatedVenuesForIssue(issue, listings),
    guides: relatedGuidesForIssue(issue),
  };
}

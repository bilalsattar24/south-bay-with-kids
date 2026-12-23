import { describe, expect, it } from "vitest";
import { loadDirectory } from "@/lib/directory/load";
import { getIssue, getLatestIssue } from "@/lib/issues";
import { relatedForIssue } from "@/lib/related";

const listings = loadDirectory().listings;

describe("related guides and venues", () => {
  it("keeps the latest issue block short and tied to directory matches", () => {
    const latest = getLatestIssue();
    if (!latest) throw new Error("expected a latest issue");
    const related = relatedForIssue(latest, listings);
    expect(related.venues.length).toBeLessThanOrEqual(4);
    expect(related.guides.length).toBeLessThanOrEqual(2);
    expect(related.venues.every((venue) => venue.href.startsWith("/directory/"))).toBe(
      true,
    );
  });

  it("links Cabrillo when an older issue mentions the aquarium", () => {
    const issue = getIssue("2026-10-05-turtle-day-pumpkins-festa");
    if (!issue) throw new Error("missing fixture issue");
    const related = relatedForIssue(issue, listings);
    expect(related.venues.map((venue) => venue.href)).toContain(
      "/directory/museums-aquariums-and-attractions/cabrillo-marine-aquarium",
    );
    expect(related.guides.map((guide) => guide.href)).toContain(
      "/guides/free-things-to-do-with-kids-south-bay",
    );
  });
});

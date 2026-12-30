import { describe, expect, it } from "vitest";
import { loadDirectory } from "@/lib/directory/load";
import { GUIDES, guideBySlug } from "@/lib/guides";

const directory = loadDirectory();
const listingBySlug = new Map(directory.listings.map((listing) => [listing.slug, listing]));

describe("evergreen guides", () => {
  it("publishes the hub paths for the first three guides", () => {
    expect(GUIDES.map((guide) => guide.path)).toEqual([
      "/guides/summer-camps-south-bay",
      "/guides/free-things-to-do-with-kids-south-bay",
      "/guides/rainy-day-indoor-play-south-bay",
    ]);
    expect(guideBySlug("summer-camps-south-bay")?.title).toContain("Summer Camps");
  });

  it("only cites directory listings that exist and are active", () => {
    for (const guide of GUIDES) {
      for (const slug of guide.listingSlugs) {
        const listing = listingBySlug.get(slug);
        expect(listing, slug).toBeTruthy();
        expect(listing?.status).toBe("active");
      }
      for (const venue of guide.venues) {
        expect(guide.listingSlugs).toContain(venue.listingSlug);
        expect(listingBySlug.get(venue.listingSlug)?.status).toBe("active");
      }
    }
  });

  it("repeats hours only when the directory listing has those hours", () => {
    const jumpify = listingBySlug.get("jumpify");
    const southPlay = listingBySlug.get("south-play");
    expect(jumpify?.hours).toBe("Mon-Sat 10am-8pm, Sun 11am-7pm");
    expect(southPlay?.hours).toBe("Tue-Fri 10am-3pm day play; Sat-Sun private parties");

    const rainy = guideBySlug("rainy-day-indoor-play-south-bay");
    expect(rainy?.listingSlugs).toContain("jumpify");
    expect(rainy?.listingSlugs).toContain("south-play");

    for (const listing of directory.listings) {
      if (listing.hours) continue;
      for (const guide of GUIDES) {
        const note = guide.venues.find((venue) => venue.listingSlug === listing.slug)?.note ?? "";
        expect(note).not.toMatch(/\b\d{1,2}\s*(am|pm)\b/i);
      }
    }
  });

  it("keeps camp claims tied to listings whose notes mention camps", () => {
    const camps = guideBySlug("summer-camps-south-bay");
    expect(camps?.listingSlugs).toEqual(["dig-it", "my-gym-torrance", "adventureplex"]);
    expect(listingBySlug.get("dig-it")?.description).toMatch(/camps/i);
    expect(listingBySlug.get("my-gym-torrance")?.description).toMatch(/camps/i);
    expect(listingBySlug.get("adventureplex")?.notes).toMatch(/camps/i);
  });

  it("talks to South Bay parents instead of reading like internal notes", () => {
    const camps = guideBySlug("summer-camps-south-bay");
    const intro = camps?.intro.join(" ") ?? "";
    expect(intro).toMatch(/South Bay/i);
    expect(intro).toMatch(/spring registration/i);
    expect(intro).toMatch(/year-round directory categories/i);
    expect(intro).not.toMatch(/does not have a camps category/i);
    expect(intro).not.toMatch(/not stored here/i);

    const banned = [
      "does not have a camps category",
      "not stored here",
      "directory listing says",
      "seed notes",
      "already show up in the directory",
      "verified hours",
      "leaves it unknown",
      "the listing does not publish",
    ];
    for (const guide of GUIDES) {
      const text = [
        guide.description,
        ...guide.intro,
        ...guide.venues.map((venue) => venue.note),
        ...guide.places.map((place) => place.note),
        ...guide.links.map((link) => link.note),
        ...guide.closing,
      ]
        .join(" ")
        .toLowerCase();
      for (const phrase of banned) {
        expect(text, `${guide.slug}: ${phrase}`).not.toContain(phrase);
      }
    }
  });
});

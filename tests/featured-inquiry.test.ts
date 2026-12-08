import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { buildDirectory } from "@/lib/directory/build";
import { CATEGORIES } from "@/lib/directory/categories";
import {
  DEFAULT_FEATURED_INBOX,
  FEATURED_MONTHLY_DOLLARS,
  FEATURED_SPOTS_PER_CATEGORY,
  FEATURED_YEARLY_DOLLARS,
  featuredAvailabilitySentence,
  featuredInbox,
  inquiryMailto,
  normalizeWebsite,
  openFeaturedSpots,
  validateInquiry,
  type InquiryInput,
} from "@/lib/featured-inquiry";

const csv = fs.readFileSync(path.join(process.cwd(), "data/directory/listings.csv"), "utf8");
const directory = buildDirectory(csv, [], {});
const categoryNames = CATEGORIES.map((category) => category.name);

const valid: InquiryInput = {
  businessName: "DIG IT",
  contactName: "Sam Lee",
  email: "sam@digit.example",
  website: "digit.example",
  category: "Indoor Playgrounds & Play Spaces",
  message: "We host birthday parties on Saturdays.",
};

describe("featured spots", () => {
  it("prices a spot at the directory plan and keeps two per category", () => {
    expect(FEATURED_MONTHLY_DOLLARS).toBe(29);
    expect(FEATURED_YEARLY_DOLLARS).toBe(290);
    expect(FEATURED_SPOTS_PER_CATEGORY).toBe(2);
  });

  it("reports every seeded category as open because none are featured", () => {
    const spots = openFeaturedSpots(directory.categories, directory.listings);
    expect(spots).toHaveLength(14);
    expect(spots.every((spot) => spot.open === 2)).toBe(true);
    expect(featuredAvailabilitySentence(spots)).toBe(
      "Both featured spots are open in every category right now.",
    );
  });

  it("counts a filled category as having no open spots", () => {
    const featured = buildDirectory(csv, [], {
      "dig-it": { featured: true, featuredRank: 1 },
      jumpify: { featured: true, featuredRank: 2 },
    });
    const spots = openFeaturedSpots(featured.categories, featured.listings);
    const indoor = spots.find((spot) => spot.slug === "indoor-playgrounds-and-play-spaces");
    expect(indoor?.open).toBe(0);
    expect(featuredAvailabilitySentence(spots)).not.toMatch(/every category/i);
    expect(featuredAvailabilitySentence(spots)).toContain("Dance Studios");
    expect(featuredAvailabilitySentence(spots)).not.toContain("Indoor Playgrounds");
  });
});

describe("featured inquiry", () => {
  it("normalizes a website and rejects a script URL", () => {
    expect(normalizeWebsite("")).toBe("");
    expect(normalizeWebsite("digit.example/parties")).toBe("https://digit.example/parties");
    expect(normalizeWebsite("javascript:alert(1)")).toBeNull();
    expect(normalizeWebsite("not a website")).toBeNull();
  });

  it("builds a mailto the owner can read", () => {
    const result = validateInquiry(valid, categoryNames);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.website).toBe("https://digit.example/");
    expect(result.value.businessName).toBe("DIG IT");

    const href = inquiryMailto(result.value, "owner@example.com");
    const url = new URL(href);
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe("owner@example.com");
    expect(url.searchParams.get("subject")).toBe("Featured spot: DIG IT");
    const body = url.searchParams.get("body") ?? "";
    expect(body).toContain("Business: DIG IT");
    expect(body).toContain("Contact: Sam Lee");
    expect(body).toContain("Email: sam@digit.example");
    expect(body).toContain("Website: https://digit.example/");
    expect(body).toContain("Category: Indoor Playgrounds & Play Spaces");
    expect(body).toContain("We host birthday parties on Saturdays.");
  });

  it("collapses a line break in the business name", () => {
    const result = validateInquiry(
      { ...valid, businessName: "DIG\nIT" },
      categoryNames,
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.businessName).toBe("DIG IT");
    expect(inquiryMailto(result.value, DEFAULT_FEATURED_INBOX)).not.toMatch(/subject=[^&]*%0A/i);
  });

  it("asks for a real category and a real email", () => {
    const result = validateInquiry(
      { ...valid, email: "not-an-email", category: "Party hats", website: "" },
      categoryNames,
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.email).toBeTruthy();
    expect(result.errors.category).toBeTruthy();
    expect(result.errors.website).toBeUndefined();
  });

  it("uses the default inbox unless a real address is configured", () => {
    expect(featuredInbox(undefined)).toBe(DEFAULT_FEATURED_INBOX);
    expect(featuredInbox("")).toBe(DEFAULT_FEATURED_INBOX);
    expect(featuredInbox("not-an-email")).toBe(DEFAULT_FEATURED_INBOX);
    expect(featuredInbox(" ads@example.com ")).toBe("ads@example.com");
  });
});

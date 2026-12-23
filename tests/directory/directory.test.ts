import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import {
  isBeehiivSignupSuccess,
  shouldTrackSignup,
  signUpParams,
  outboundClickParams,
  GA_MEASUREMENT_ID,
  FORM_LOCATIONS,
} from "@/lib/analytics";
import { buildDirectory, listingsForCategory, orderedCategoryListings } from "@/lib/directory/build";
import { CATEGORIES } from "@/lib/directory/categories";
import { findListingForPlace } from "@/lib/directory/match";
import { categoryJsonLd, listingJsonLd } from "@/lib/directory/schema";
import { categoryCrumbs, listingCrumbs, listingMetaDescription, listingTitle } from "@/lib/directory/seo";
import { areaCode, slugify, streetKey } from "@/lib/directory/text";
import { getIssues } from "@/lib/issues";
import sitemap from "@/app/sitemap";

const csv = fs.readFileSync(path.join(process.cwd(), "data/directory/listings.csv"), "utf8");
const directory = buildDirectory(csv, [], {});

const BANNED =
  /FEATURED CANDIDATE|featured candidate|cleanup|not verified|sales target|sponsorship|owner decision|area code|left blank|no own website/i;

describe("seed listings", () => {
  it("loads 72 businesses across the 14 categories", () => {
    expect(directory.listings).toHaveLength(72);
    expect(directory.categories).toHaveLength(14);
    expect(directory.categories.map((category) => category.count)).toEqual([
      8, 5, 6, 4, 7, 6, 3, 5, 5, 5, 5, 4, 4, 5,
    ]);
  });

  it("uses stable category slugs and leaves every listing unfeatured", () => {
    expect(directory.categories.map((category) => category.slug)).toEqual(
      CATEGORIES.map((category) => category.slug),
    );
    for (const category of CATEGORIES) {
      expect(slugify(category.name)).toBe(category.slug);
    }
    expect(directory.listings.every((listing) => listing.featured === false)).toBe(true);
    expect(directory.listings.every((listing) => listing.featuredRank === null)).toBe(true);
    expect(directory.listings.every((listing) => listing.status === "active")).toBe(true);
  });

  it("keeps blank fields blank and hides internal notes", () => {
    const masters = directory.listings.find((listing) => listing.slug === "masters-choice-martial-arts");
    const janie = directory.listings.find((listing) => listing.slug === "janie-and-joes-cuts-for-kids");
    expect(masters?.phone).toBe("");
    expect(masters?.website).toBe("");
    expect(janie?.website).toBe("");
    expect(janie?.phone).toBe("(310) 944-4343");
    expect(janie?.description).toBe("Kids' salon in Redondo Beach. Books via Fresha.");

    for (const listing of directory.listings) {
      expect(listing.description).not.toMatch(BANNED);
      expect(listing.hours).not.toMatch(/FEATURED CANDIDATE|verified/i);
      expect(listing.description.length).toBeGreaterThan(0);
    }
    expect(directory.listings.filter((listing) => listing.featuredCandidate)).toHaveLength(27);
  });

  it("sorts basic listings A to Z, ignoring a leading The", () => {
    const gymnastics = listingsForCategory(directory, "gymnastics-tumbling-and-kids-fitness");
    expect(gymnastics.featured).toEqual([]);
    expect(gymnastics.basic.map((listing) => listing.name)).toEqual([
      "Aerial Gymnastics Club - Torrance",
      "Fit Kids Gymnastics Center",
      "Flight School Gymnastics",
      "Gymnastics Kids Club",
      "KidStrong Torrance",
      "The Little Gym of Torrance",
      "My Gym Torrance",
    ]);
  });

  it("stores verified hours without putting them in the public description", () => {
    const jumpify = directory.listings.find((listing) => listing.slug === "jumpify");
    const southPlay = directory.listings.find((listing) => listing.slug === "south-play");
    const aikido = directory.listings.find((listing) => listing.slug === "torrance-aikido-club");
    expect(jumpify?.hours).toBe("Mon-Sat 10am-8pm, Sun 11am-7pm");
    expect(jumpify?.description).toBe("Trampoline park at Del Amo Fashion Center.");
    expect(southPlay?.hours).toBe("Tue-Fri 10am-3pm day play; Sat-Sun private parties");
    expect(aikido?.hours).toMatch(/Youth Mon\/Wed/);
    expect(aikido?.description).not.toMatch(/verified/i);
  });
});

describe("removed listings", () => {
  it("flips status and keeps the old path pointed at the category", () => {
    const removed = buildDirectory(csv, [
      {
        slug: "dig-it",
        reason: "closed",
        note: "Closed after the seed.",
        removedAt: "2026-12-04",
      },
    ]);
    const digIt = removed.listings.find((listing) => listing.slug === "dig-it");
    expect(digIt?.status).toBe("removed");
    expect(digIt?.removalReason).toBe("closed");
    expect(digIt?.path).toBe("/directory/indoor-playgrounds-and-play-spaces/dig-it");
    const lists = listingsForCategory(removed, "indoor-playgrounds-and-play-spaces");
    expect(lists.basic.some((listing) => listing.slug === "dig-it")).toBe(false);
    expect(removed.categories[0].count).toBe(7);
  });
});

describe("featured slots", () => {
  it("puts at most two featured listings above the alphabetical list", () => {
    const featured = buildDirectory(csv, [], {
      "dig-it": { featured: true, featuredRank: 1 },
      jumpify: { featured: true, featuredRank: 2, deals: ["First visit free"] },
    });
    const lists = listingsForCategory(featured, "indoor-playgrounds-and-play-spaces");
    expect(lists.featured.map((listing) => listing.slug)).toEqual(["dig-it", "jumpify"]);
    expect(orderedCategoryListings(lists).map((listing) => listing.slug)[0]).toBe("dig-it");
    expect(lists.basic.some((listing) => listing.slug === "dig-it")).toBe(false);
  });
});

describe("directory SEO", () => {
  it("gives every index, category, and listing page a unique title and description", () => {
    const titles = [
      "Kids Directory for Torrance & the South Bay",
      ...directory.categories.map((category) => category.title),
      ...directory.listings.map((listing) => listingTitle(listing)),
    ];
    const descriptions = [
      "A parent-checked directory of kid-friendly businesses in Torrance and the South Bay: indoor playgrounds, swim lessons, dance, dentists, preschools, and more.",
      ...directory.categories.map((category) => category.description),
      ...directory.listings.map((listing) => listingMetaDescription(listing)),
    ];
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const description of descriptions) {
      expect(description.length).toBeGreaterThan(50);
      expect(description.length).toBeLessThanOrEqual(160);
    }
    expect(directory.categories[0].description.toLowerCase()).toContain("indoor playgrounds in torrance");
    expect(directory.categories[1].description.toLowerCase()).toContain("kids swim schools in torrance");
  });

  it("uses search-oriented titles on the top seven category hubs", () => {
    const expected: Record<string, string> = {
      "pediatric-dentists-and-orthodontists":
        "Best Pediatric Dentists in Torrance & the South Bay (LA)",
      "indoor-playgrounds-and-play-spaces":
        "Best Indoor Playgrounds in Torrance & the South Bay (LA)",
      "gymnastics-tumbling-and-kids-fitness":
        "Best Gymnastics & Kids Fitness in Torrance & the South Bay (LA)",
      "dance-studios": "Best Dance Studios in Torrance & the South Bay (LA)",
      "birthday-party-venues-and-family-entertainment":
        "Best Birthday Party Venues in Torrance & the South Bay (LA)",
      "swim-schools-and-lessons": "Best Swim Schools in Torrance & the South Bay (LA)",
      "youth-sports-and-leagues":
        "Best Youth Sports & Leagues in Torrance & the South Bay (LA)",
    };
    for (const [slug, title] of Object.entries(expected)) {
      const category = directory.categories.find((item) => item.slug === slug);
      expect(category?.title).toBe(title);
      expect(category?.description).toContain("Torrance");
      expect(category?.description).toContain("South Bay");
      expect(category?.description).toContain("(LA)");
    }
  });

  it("adds parent-decision sections on the top seven hubs, grounded in listing records", () => {
    const hubSlugs = [
      "pediatric-dentists-and-orthodontists",
      "indoor-playgrounds-and-play-spaces",
      "gymnastics-tumbling-and-kids-fitness",
      "dance-studios",
      "birthday-party-venues-and-family-entertainment",
      "swim-schools-and-lessons",
      "youth-sports-and-leagues",
    ];
    for (const slug of hubSlugs) {
      const category = directory.categories.find((item) => item.slug === slug);
      const listings = directory.listings.filter((listing) => listing.categorySlug === slug);
      expect(category?.sections?.length).toBeGreaterThan(0);
      const copy = [
        ...(category?.intro ?? []),
        ...(category?.sections ?? []).flatMap((section) => [section.heading, ...section.paragraphs]),
      ].join(" ");
      for (const listing of listings) {
        expect(copy).toContain(listing.name);
        expect(copy).toContain(listing.city);
      }
      expect(copy).not.toMatch(/\$\d/);
    }
    const other = directory.categories.filter((category) => !hubSlugs.includes(category.slug));
    expect(other.every((category) => !category.sections?.length)).toBe(true);
  });

  it("starts every listing meta description with a capital letter and natural phrasing", () => {
    for (const listing of directory.listings) {
      const description = listingMetaDescription(listing);
      expect(description[0]).toMatch(/[A-Z]/);
      expect(description).not.toMatch(/^[a-z]/);
      expect(description.startsWith(listing.searchPhrase)).toBe(true);
      expect(description).toContain(`${listing.name} in ${listing.city || "the South Bay"}`);
      expect(description).not.toMatch(/ in [^.]+: /);
    }
  });

  it("builds LocalBusiness, ItemList, and BreadcrumbList from real fields", () => {
    const cabrillo = directory.listings.find((listing) => listing.slug === "cabrillo-marine-aquarium");
    const masters = directory.listings.find((listing) => listing.slug === "masters-choice-martial-arts");
    if (!cabrillo || !masters) throw new Error("missing fixture listing");

    const cabrilloLd = listingJsonLd(cabrillo, listingCrumbs(cabrillo));
    const graph = cabrilloLd["@graph"] as Record<string, unknown>[];
    expect(graph[0]["@type"]).toBe("Aquarium");
    expect(graph[0].name).toBe("Cabrillo Marine Aquarium");
    expect(graph[0].telephone).toBe("(310) 548-7562");
    expect(graph[0].url).toBe("https://www.cabrillomarineaquarium.org");
    expect(graph[1]["@type"]).toBe("BreadcrumbList");

    const mastersLd = listingJsonLd(masters, listingCrumbs(masters));
    const mastersBusiness = (mastersLd["@graph"] as Record<string, unknown>[])[0];
    expect(mastersBusiness.telephone).toBeUndefined();
    expect(mastersBusiness.url).toBe("https://www.southbaywithkids.com/directory/martial-arts/masters-choice-martial-arts");

    const indoor = directory.categories[0];
    const ordered = orderedCategoryListings(listingsForCategory(directory, indoor.slug));
    const itemList = categoryJsonLd(`${indoor.name} in the South Bay`, ordered, categoryCrumbs(indoor));
    const list = (itemList["@graph"] as Record<string, unknown>[])[0];
    expect(list["@type"]).toBe("ItemList");
    expect(list.numberOfItems).toBe(8);
    expect((list.itemListElement as { position: number }[])[0].position).toBe(1);
  });
});

describe("issue venue links", () => {
  it("links Cabrillo and Madrona picks and leaves other aquariums alone", () => {
    const matched = new Map<string, number>();
    for (const issue of getIssues()) {
      for (const pick of issue.picks) {
        const listing = findListingForPlace(directory.listings, {
          venueName: pick.venue_name,
          address: pick.address,
        });
        if (!listing) continue;
        matched.set(listing.slug, (matched.get(listing.slug) ?? 0) + 1);
        if ((pick.venue_name ?? "").includes("Cabrillo Marine Aquarium")) {
          expect(listing.slug).toBe("cabrillo-marine-aquarium");
        }
        if ((pick.venue_name ?? "").startsWith("Madrona Marsh")) {
          expect(listing.slug).toBe("madrona-marsh-preserve-and-nature-center");
        }
        expect(pick.venue_name).not.toBe("Aquarium of the Pacific");
      }
    }
    expect(matched.get("cabrillo-marine-aquarium")).toBeGreaterThan(10);
    expect(matched.get("madrona-marsh-preserve-and-nature-center")).toBeGreaterThan(10);
    expect([...matched.keys()].sort()).toEqual([
      "cabrillo-marine-aquarium",
      "madrona-marsh-preserve-and-nature-center",
    ]);
  });
});

describe("sitemap", () => {
  it("includes every active directory URL and skips nothing in the seed", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://www.southbaywithkids.com/directory");
    expect(urls).toContain("https://www.southbaywithkids.com/subscribe");
    expect(urls).toContain("https://www.southbaywithkids.com/get-featured");
    expect(urls).toContain("https://www.southbaywithkids.com/this-weekend");
    expect(urls).toContain("https://www.southbaywithkids.com/guides");
    expect(urls).toContain("https://www.southbaywithkids.com/guides/summer-camps-south-bay");
    expect(urls).toContain(
      "https://www.southbaywithkids.com/guides/free-things-to-do-with-kids-south-bay",
    );
    expect(urls).toContain(
      "https://www.southbaywithkids.com/guides/rainy-day-indoor-play-south-bay",
    );
    for (const category of directory.categories) {
      expect(urls).toContain(`https://www.southbaywithkids.com/directory/${category.slug}`);
    }
    for (const listing of directory.listings) {
      expect(urls).toContain(`https://www.southbaywithkids.com${listing.path}`);
    }
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe("analytics events", () => {
  it("uses the approved measurement id and signup locations", () => {
    expect(GA_MEASUREMENT_ID).toBe("G-LPR1XVGCB9");
    expect(FORM_LOCATIONS).toEqual([
      "homepage",
      "issue",
      "directory_index",
      "directory_category",
      "directory_listing",
      "subscribe",
      "this_weekend",
      "guides_index",
      "guide",
    ]);
    expect(signUpParams("directory_listing")).toEqual({
      method: "beehiiv",
      form_location: "directory_listing",
    });
    expect(outboundClickParams("DIG IT", "Indoor Playgrounds & Play Spaces", "website")).toEqual({
      business_name: "DIG IT",
      category: "Indoor Playgrounds & Play Spaces",
      link_type: "website",
    });
  });

  it("counts a Beehiiv success toast once", () => {
    expect(
      isBeehiivSignupSuccess("https://subscribe-forms.beehiiv.com", {
        type: "beehiiv:success-toast",
      }),
    ).toBe(true);
    expect(
      isBeehiivSignupSuccess("https://subscribe-forms.beehiiv.com", { type: "beehiiv:submitted" }),
    ).toBe(true);
    expect(
      isBeehiivSignupSuccess("https://subscribe-forms.beehiiv.com", {
        type: "beehiiv:redirect",
        url: "https://example.com/thanks",
      }),
    ).toBe(true);
    expect(
      isBeehiivSignupSuccess("https://subscribe-forms.beehiiv.com", { type: "beehiiv:redirect" }),
    ).toBe(false);
    expect(isBeehiivSignupSuccess("https://evil.example", { type: "beehiiv:success-toast" })).toBe(
      false,
    );
    expect(isBeehiivSignupSuccess("https://subscribe-forms.beehiiv.com", { type: "beehiiv:styles" })).toBe(
      false,
    );
    expect(isBeehiivSignupSuccess("https://subscribe-forms.beehiiv.com", { type: "beehiiv:loaded" })).toBe(
      false,
    );
    const first = shouldTrackSignup({ at: 0, location: "" }, "directory_index", 1000);
    expect(first.track).toBe(true);
    const second = shouldTrackSignup(first.state, "directory_index", 1200);
    expect(second.track).toBe(false);
  });
});

describe("data notes", () => {
  it("records blank fields, odd area codes, and shared street addresses", () => {
    const blankPhone = directory.listings.filter((listing) => !listing.phone).map((listing) => listing.name);
    const blankWebsite = directory.listings
      .filter((listing) => !listing.website)
      .map((listing) => listing.name)
      .sort();
    expect(blankPhone).toEqual(["Masters Choice Martial Arts"]);
    expect(blankWebsite).toEqual([
      "Janie and Joe's Cuts for Kids",
      "Masters Choice Martial Arts",
    ]);

    const oddPhones = directory.listings
      .filter((listing) => {
        const code = areaCode(listing.phone);
        return code !== null && !["310", "424"].includes(code);
      })
      .map((listing) => `${areaCode(listing.phone)} ${listing.name}`)
      .sort();
    expect(oddPhones).toEqual([
      "323 South Bay Dance Center",
      "844 Jumpify",
      "855 Tutor Time of Torrance",
      "909 South Bay Educational Therapy",
      "949 We Rock the Spectrum - Redondo Beach",
    ]);

    const byStreet = new Map<string, string[]>();
    for (const listing of directory.listings) {
      const key = streetKey(listing.address);
      if (!key) continue;
      byStreet.set(key, [...(byStreet.get(key) ?? []), listing.name]);
    }
    const shared = [...byStreet.entries()]
      .filter(([, names]) => names.length > 1)
      .sort((a, b) => a[0].localeCompare(b[0]));
    expect(shared).toEqual([
      ["21880 hawthorne blvd", ["Big Blue Swim School", "Dave & Buster's Torrance"]],
      ["3525 w carson st", ["DIG IT", "Jumpify"]],
    ]);

    const cities = [...new Set(directory.listings.map((listing) => listing.city))].sort();
    expect(cities).toEqual([
      "El Segundo",
      "Hermosa Beach",
      "Lawndale",
      "Lomita",
      "Manhattan Beach",
      "Redondo Beach",
      "Rolling Hills Estates",
      "San Pedro",
      "Torrance",
    ]);
  });
});

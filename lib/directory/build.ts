import {
  CATEGORIES,
  LISTING_LABEL_OVERRIDES,
  SCHEMA_TYPE_OVERRIDES,
  categoryByName,
} from "@/lib/directory/categories";
import { publicNote } from "@/lib/directory/notes";
import {
  DIRECTORY_SEEDED_AT,
  REMOVAL_REASONS,
  type Directory,
  type DirectoryCategory,
  type FeaturedRank,
  type Listing,
  type ListingOverride,
  type RemovalReason,
  type RemovalRecord,
  type SearchEntry,
} from "@/lib/directory/types";
import { compareNames, parseAddress, parseCsv, slugify } from "@/lib/directory/text";

const CSV_HEADERS = ["name", "category", "address", "phone", "website", "notes"] as const;

function fail(message: string): never {
  throw new Error(`Directory data: ${message}`);
}

function asObject(value: unknown, label: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    fail(`${label} must be an object`);
  }
  return value as Record<string, unknown>;
}

function asString(value: unknown, label: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    fail(`${label} must be a non-empty string`);
  }
  return value.trim();
}

function asOptionalString(value: unknown, label: string): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== "string") fail(`${label} must be a string`);
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asStringList(value: unknown, label: string): string[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || !item.trim())) {
    fail(`${label} must be a list of non-empty strings`);
  }
  return value.map((item) => item.trim());
}

export function parseRemovals(value: unknown): RemovalRecord[] {
  if (!Array.isArray(value)) fail("removals.json must be an array");
  return value.map((entry, index) => {
    const record = asObject(entry, `removals[${index}]`);
    const reason = asString(record.reason, `removals[${index}].reason`);
    if (!REMOVAL_REASONS.includes(reason as RemovalReason)) {
      fail(`removals[${index}].reason is not a known removal reason`);
    }
    const note = record.note === undefined ? "" : asString(record.note, `removals[${index}].note`);
    return {
      slug: asString(record.slug, `removals[${index}].slug`),
      reason: reason as RemovalReason,
      note,
      removedAt: asString(record.removedAt, `removals[${index}].removedAt`),
    };
  });
}

export function parseOverrides(value: unknown): Record<string, ListingOverride> {
  const record = asObject(value, "overrides.json");
  const overrides: Record<string, ListingOverride> = {};
  for (const [slug, raw] of Object.entries(record)) {
    const entry = asObject(raw, `overrides.${slug}`);
    const override: ListingOverride = {};
    if (entry.featured !== undefined) {
      if (typeof entry.featured !== "boolean") fail(`overrides.${slug}.featured must be boolean`);
      override.featured = entry.featured;
    }
    if (entry.featuredRank !== undefined) {
      if (entry.featuredRank !== 1 && entry.featuredRank !== 2) {
        fail(`overrides.${slug}.featuredRank must be 1 or 2`);
      }
      override.featuredRank = entry.featuredRank;
    }
    const photos = asStringList(entry.photos, `overrides.${slug}.photos`);
    if (photos) {
      for (const photo of photos) {
        if (!/^https?:\/\//i.test(photo)) fail(`overrides.${slug}.photos must be http(s) URLs`);
      }
      override.photos = photos;
    }
    const hours = asOptionalString(entry.hours, `overrides.${slug}.hours`);
    if (hours !== undefined) override.hours = hours;
    const deals = asStringList(entry.deals, `overrides.${slug}.deals`);
    if (deals) override.deals = deals;
    const extended = asOptionalString(
      entry.extendedDescription,
      `overrides.${slug}.extendedDescription`,
    );
    if (extended !== undefined) override.extendedDescription = extended;
    const description = asOptionalString(entry.description, `overrides.${slug}.description`);
    if (description !== undefined) override.description = description;
    const updatedAt = asOptionalString(entry.updatedAt, `overrides.${slug}.updatedAt`);
    if (updatedAt) override.updatedAt = updatedAt;
    overrides[slug] = override;
  }
  return overrides;
}

function rowsFromCsv(csv: string): Record<(typeof CSV_HEADERS)[number], string>[] {
  const [header, ...rows] = parseCsv(csv);
  if (!header || header.length !== CSV_HEADERS.length) fail("listings.csv header is missing");
  header.forEach((column, index) => {
    if (column.trim() !== CSV_HEADERS[index]) {
      fail(`listings.csv header column ${index + 1} should be ${CSV_HEADERS[index]}`);
    }
  });

  return rows.map((row, index) => {
    if (row.length !== CSV_HEADERS.length) {
      fail(`listings.csv row ${index + 2} has ${row.length} columns`);
    }
    return {
      name: row[0].trim(),
      category: row[1].trim(),
      address: row[2].trim(),
      phone: row[3].trim(),
      website: row[4].trim(),
      notes: row[5].trim(),
    };
  });
}

function applyOverride(listing: Listing, override: ListingOverride | undefined): Listing {
  if (!override) return listing;
  const featured = override.featured ?? listing.featured;
  const featuredRank = featured ? (override.featuredRank ?? listing.featuredRank) : null;
  return {
    ...listing,
    featured,
    featuredRank,
    photos: override.photos ?? listing.photos,
    hours: override.hours === undefined ? listing.hours : (override.hours ?? ""),
    deals: override.deals ?? listing.deals,
    extendedDescription:
      override.extendedDescription === undefined
        ? listing.extendedDescription
        : (override.extendedDescription ?? ""),
    description:
      override.description === undefined ? listing.description : (override.description ?? ""),
    updatedAt: override.updatedAt ?? listing.updatedAt,
  };
}

function validateListing(listing: Listing): void {
  if (!listing.name) fail("a listing is missing a name");
  if (!listing.address) fail(`${listing.name} is missing an address`);
  if (listing.featured) {
    if (listing.featuredRank !== 1 && listing.featuredRank !== 2) {
      fail(`${listing.name} is featured without featuredRank 1 or 2`);
    }
  } else if (listing.featuredRank !== null) {
    fail(`${listing.name} has a featured rank but is not featured`);
  }
  if (listing.photos.length > 6) fail(`${listing.name} has more than 6 photos`);
}

export function buildDirectory(
  csv: string,
  removalsInput: unknown = [],
  overridesInput: unknown = {},
): Directory {
  const removals = parseRemovals(removalsInput);
  const overrides = parseOverrides(overridesInput);
  const removalBySlug = new Map<string, RemovalRecord>();
  for (const removal of removals) {
    if (removalBySlug.has(removal.slug)) fail(`duplicate removal for ${removal.slug}`);
    removalBySlug.set(removal.slug, removal);
  }

  const seenSlugs = new Set<string>();
  const listings: Listing[] = rowsFromCsv(csv).map((row) => {
    if (!row.name) fail("a listing is missing a name");
    const category = categoryByName(row.category);
    if (!category) fail(`${row.name} has unknown category "${row.category}"`);
    const parsed = parseAddress(row.address);
    if (!parsed) fail(`${row.name} has an address that is not "street, city, ST ZIP"`);
    const slug = slugify(row.name);
    if (!slug) fail(`${row.name} produced an empty slug`);
    if (seenSlugs.has(slug)) fail(`duplicate slug ${slug}`);
    seenSlugs.add(slug);
    if (row.website && !/^https?:\/\//i.test(row.website)) {
      fail(`${row.name} website is not an http(s) URL`);
    }

    const note = publicNote(row.notes);
    const removal = removalBySlug.get(slug);
    const base: Listing = {
      name: row.name,
      slug,
      categorySlug: category.slug,
      categoryName: category.name,
      address: row.address,
      streetAddress: parsed.streetAddress,
      city: parsed.city,
      region: parsed.region,
      postalCode: parsed.postalCode,
      phone: row.phone,
      website: row.website,
      description: note.description,
      extendedDescription: "",
      hours: note.hours,
      deals: [],
      photos: [],
      featured: false,
      featuredRank: null,
      featuredCandidate: note.featuredCandidate,
      notes: row.notes,
      status: removal ? "removed" : "active",
      removalReason: removal?.reason ?? null,
      removalNote: removal?.note ?? "",
      removedAt: removal?.removedAt ?? null,
      createdAt: DIRECTORY_SEEDED_AT,
      updatedAt: removal?.removedAt ?? DIRECTORY_SEEDED_AT,
      path: `/directory/${category.slug}/${slug}`,
      schemaType: SCHEMA_TYPE_OVERRIDES[slug] ?? category.schemaType,
      listingLabel: LISTING_LABEL_OVERRIDES[slug] ?? category.listingLabel,
      searchPhrase: category.searchPhrase,
    };
    return applyOverride(base, overrides[slug]);
  });

  for (const slug of Object.keys(overrides)) {
    if (!seenSlugs.has(slug)) fail(`override for unknown listing ${slug}`);
  }
  for (const slug of removalBySlug.keys()) {
    if (!seenSlugs.has(slug)) fail(`removal for unknown listing ${slug}`);
  }

  const featuredByCategory = new Map<string, FeaturedRank[]>();
  for (const listing of listings) {
    validateListing(listing);
    if (listing.status !== "active" || !listing.featured || !listing.featuredRank) continue;
    const ranks = featuredByCategory.get(listing.categorySlug) ?? [];
    if (ranks.includes(listing.featuredRank)) {
      fail(`two featured listings in ${listing.categorySlug} use rank ${listing.featuredRank}`);
    }
    ranks.push(listing.featuredRank);
    if (ranks.length > 2) fail(`${listing.categorySlug} has more than two featured listings`);
    featuredByCategory.set(listing.categorySlug, ranks);
  }

  const categories: DirectoryCategory[] = CATEGORIES.map((category) => ({
    ...category,
    count: listings.filter(
      (listing) => listing.status === "active" && listing.categorySlug === category.slug,
    ).length,
  }));

  for (const category of categories) {
    if (category.count === 0) {
      const removed = listings.some(
        (listing) => listing.categorySlug === category.slug && listing.status === "removed",
      );
      if (!removed) fail(`${category.name} has no listings`);
    }
  }

  return { categories, listings };
}

export function activeListings(directory: Directory): Listing[] {
  return directory.listings.filter((listing) => listing.status === "active");
}

export function toSearchEntry(listing: Listing): SearchEntry {
  return {
    name: listing.name,
    path: listing.path,
    categoryName: listing.categoryName,
    city: listing.city,
    description: listing.description,
  };
}

export type CategoryLists = {
  featured: Listing[];
  basic: Listing[];
};

export function listingsForCategory(directory: Directory, categorySlug: string): CategoryLists {
  const rows = activeListings(directory).filter((listing) => listing.categorySlug === categorySlug);
  const featured = rows
    .filter((listing) => listing.featured)
    .sort((a, b) => (a.featuredRank ?? 9) - (b.featuredRank ?? 9) || compareNames(a.name, b.name));
  const featuredSlugs = new Set(featured.map((listing) => listing.slug));
  const basic = rows
    .filter((listing) => !featuredSlugs.has(listing.slug))
    .sort((a, b) => compareNames(a.name, b.name));
  return { featured, basic };
}

export function orderedCategoryListings(lists: CategoryLists): Listing[] {
  return [...lists.featured, ...lists.basic];
}

export function featuredStrip(directory: Directory, limit = 4): Listing[] {
  return activeListings(directory)
    .filter((listing) => listing.featured)
    .sort((a, b) => {
      const categoryOrder =
        CATEGORIES.findIndex((category) => category.slug === a.categorySlug) -
        CATEGORIES.findIndex((category) => category.slug === b.categorySlug);
      if (categoryOrder !== 0) return categoryOrder;
      return (a.featuredRank ?? 9) - (b.featuredRank ?? 9) || compareNames(a.name, b.name);
    })
    .slice(0, limit);
}

export function findListing(
  directory: Directory,
  categorySlug: string,
  slug: string,
): Listing | undefined {
  return directory.listings.find(
    (listing) => listing.categorySlug === categorySlug && listing.slug === slug,
  );
}

export const REMOVAL_REASONS = [
  "closed",
  "out-of-area",
  "duplicate",
  "not-kid-relevant",
  "bad-data",
] as const;

export type RemovalReason = (typeof REMOVAL_REASONS)[number];

export type ListingStatus = "active" | "removed";

export type FeaturedRank = 1 | 2;

export type RemovalRecord = {
  slug: string;
  reason: RemovalReason;
  note: string;
  removedAt: string;
};

export type ListingOverride = {
  featured?: boolean;
  featuredRank?: FeaturedRank;
  photos?: string[];
  hours?: string | null;
  deals?: string[];
  extendedDescription?: string | null;
  description?: string | null;
  updatedAt?: string;
};

export type Listing = {
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  address: string;
  streetAddress: string;
  city: string;
  region: string;
  postalCode: string;
  phone: string;
  website: string;
  description: string;
  extendedDescription: string;
  hours: string;
  deals: string[];
  photos: string[];
  featured: boolean;
  featuredRank: FeaturedRank | null;
  featuredCandidate: boolean;
  notes: string;
  status: ListingStatus;
  removalReason: RemovalReason | null;
  removalNote: string;
  removedAt: string | null;
  createdAt: string;
  updatedAt: string;
  path: string;
  schemaType: string;
  listingLabel: string;
  searchPhrase: string;
};

export type CategorySection = {
  heading: string;
  paragraphs: readonly string[];
};

export type DirectoryCategory = {
  name: string;
  slug: string;
  schemaType: string;
  title: string;
  description: string;
  listingLabel: string;
  searchPhrase: string;
  intro: readonly string[];
  sections?: readonly CategorySection[];
  count: number;
};

export type Directory = {
  categories: DirectoryCategory[];
  listings: Listing[];
};

export type SearchEntry = {
  name: string;
  path: string;
  categoryName: string;
  city: string;
  description: string;
};

export const DIRECTORY_SEEDED_AT = "2026-12-04";

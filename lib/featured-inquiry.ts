const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Inbox for featured-spot notes. Override with NEXT_PUBLIC_FEATURED_INBOX. */
export const DEFAULT_FEATURED_INBOX = "bilalsattar24@gmail.com";

/** docs/directory-plan.md pricing. The directory build rejects a third featured listing. */
export const FEATURED_MONTHLY_DOLLARS = 29;
export const FEATURED_YEARLY_DOLLARS = 290;
export const FEATURED_SPOTS_PER_CATEGORY = 2;

export const INQUIRY_LIMITS = {
  businessName: 120,
  contactName: 120,
  email: 200,
  website: 300,
  message: 800,
} as const;

export type InquiryField = "businessName" | "contactName" | "email" | "website" | "category" | "message";

export type InquiryInput = Record<InquiryField, string>;

export type InquiryErrors = Partial<Record<InquiryField, string>>;

export type FeaturedInquiry = {
  businessName: string;
  contactName: string;
  email: string;
  website: string;
  category: string;
  message: string;
};

export type SpotCount = {
  name: string;
  slug: string;
  open: number;
};

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

export function featuredInbox(raw = process.env.NEXT_PUBLIC_FEATURED_INBOX): string {
  const value = raw?.trim() ?? "";
  if (value && EMAIL.test(value)) return value;
  return DEFAULT_FEATURED_INBOX;
}

export function openFeaturedSpots(
  categories: readonly { name: string; slug: string }[],
  listings: readonly { categorySlug: string; featured: boolean; status: string }[],
): SpotCount[] {
  return categories.map((category) => {
    const taken = listings.filter(
      (listing) =>
        listing.status === "active" && listing.featured && listing.categorySlug === category.slug,
    ).length;
    return {
      name: category.name,
      slug: category.slug,
      open: Math.max(0, FEATURED_SPOTS_PER_CATEGORY - taken),
    };
  });
}

export function featuredAvailabilitySentence(spots: readonly SpotCount[]): string {
  if (spots.length === 0 || spots.every((spot) => spot.open === FEATURED_SPOTS_PER_CATEGORY)) {
    return "Both featured spots are open in every category right now.";
  }
  const room = spots.filter((spot) => spot.open > 0);
  if (room.length === 0) {
    return "Both featured spots are taken in every category right now. You can still send a note, and we will say if a spot is full.";
  }
  return `These categories still have an open featured spot: ${joinNames(room.map((spot) => spot.name))}.`;
}

function joinNames(names: readonly string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

/**
 * Accepts a bare domain or an http(s) URL. Returns "" when the field is blank,
 * or null when the value is not a website.
 */
export function normalizeWebsite(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.length > INQUIRY_LIMITS.website || /\s/.test(trimmed)) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (!url.hostname.includes(".") || url.hostname.startsWith(".")) return null;
  return url.toString();
}

export function validateInquiry(
  input: InquiryInput,
  categories: readonly string[],
): { ok: true; value: FeaturedInquiry } | { ok: false; errors: InquiryErrors } {
  const errors: InquiryErrors = {};
  const businessName = oneLine(input.businessName);
  const contactName = oneLine(input.contactName);
  const email = oneLine(input.email);
  const category = oneLine(input.category);
  const message = input.message.replace(/\r\n/g, "\n").trim();
  const website = normalizeWebsite(input.website);

  if (!businessName) errors.businessName = "Enter the business name.";
  else if (businessName.length > INQUIRY_LIMITS.businessName) {
    errors.businessName = `Keep the business name under ${INQUIRY_LIMITS.businessName} characters.`;
  }

  if (!contactName) errors.contactName = "Enter your name.";
  else if (contactName.length > INQUIRY_LIMITS.contactName) {
    errors.contactName = `Keep your name under ${INQUIRY_LIMITS.contactName} characters.`;
  }

  if (!email) errors.email = "Enter your email.";
  else if (email.length > INQUIRY_LIMITS.email || !EMAIL.test(email)) {
    errors.email = "Enter an email address you check.";
  }

  if (website === null) errors.website = "Enter a website like example.com, or leave it blank.";

  if (!category || !categories.includes(category)) errors.category = "Choose a category.";

  if (!message) errors.message = "Add a short note.";
  else if (message.length > INQUIRY_LIMITS.message) {
    errors.message = `Keep the note under ${INQUIRY_LIMITS.message} characters.`;
  }

  if (Object.keys(errors).length > 0 || website === null) return { ok: false, errors };

  return {
    ok: true,
    value: { businessName, contactName, email, website, category, message },
  };
}

export function inquiryBody(inquiry: FeaturedInquiry): string {
  return [
    `Business: ${inquiry.businessName}`,
    `Contact: ${inquiry.contactName}`,
    `Email: ${inquiry.email}`,
    `Website: ${inquiry.website || "(none)"}`,
    `Category: ${inquiry.category}`,
    "",
    inquiry.message,
  ].join("\n");
}

export function inquiryMailto(inquiry: FeaturedInquiry, inbox: string): string {
  const subject = `Featured spot: ${inquiry.businessName}`.slice(0, 120);
  return `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(inquiryBody(inquiry))}`;
}

import fs from "fs";
import path from "path";

export const ISSUE_SECTIONS = [
  "this-weekend",
  "coming-up",
  "free-this-week",
  "watch",
] as const;

export type IssueSection = (typeof ISSUE_SECTIONS)[number];

export type CostKind = "free" | "required" | "suggested-donation";

export type EventPick = {
  name: string;
  url: string;
  section: IssueSection;
  when?: string;
  city?: string;
  address?: string;
  family_of_4_estimate: number | null;
  cost_math?: string;
  cost_kind?: CostKind;
  parking?: string;
  food?: string;
  why?: string;
  age_gate?: string;
} & EventApiFields;

/**
 * Optional structured fields read by the Events API (`/api/v1/events`).
 * `undefined` (key absent) means "derive from the free-text fields";
 * an explicit `null` means "known to be unknown — do not derive".
 */
export type EventApiFields = {
  id?: string;
  starts_at?: string | null;
  ends_at?: string | null;
  time_tbd?: boolean;
  venue_name?: string | null;
  street_address?: string | null;
  is_free?: boolean;
  price_text?: string | null;
  image_url?: string | null;
  description?: string;
  category?: string;
  status?: string;
  verified?: boolean;
  last_checked_at?: string;
};

/** Optional standalone callout rendered after the weekend picks. */
export type IssueAnnouncement = {
  heading: string;
  body: string;
};

export type Issue = {
  slug: string;
  date: string;
  dateLabel: string;
  title: string;
  intro: string;
  href: string;
  picks: EventPick[];
  last_checked_at?: string;
  announcement?: IssueAnnouncement;
};

const ISSUES_DIR = path.join(process.cwd(), "content", "issues");
const ISSUE_FILE = /^(\d{4}-\d{2}-\d{2})-(.+)\.json$/;
const SECTIONS = new Set<string>(ISSUE_SECTIONS);
const COST_KINDS = new Set<string>(["free", "required", "suggested-donation"]);

function formatDate(iso: string) {
  const parsed = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function asTrimmedString(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function asNullableString(value: unknown): string | null | undefined {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;
  return asTrimmedString(value) ?? null;
}

function asBoolean(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

function parseApiFields(pick: Record<string, unknown>): EventApiFields {
  return {
    id: asTrimmedString(pick.id),
    starts_at: asNullableString(pick.starts_at),
    ends_at: asNullableString(pick.ends_at),
    time_tbd: asBoolean(pick.time_tbd),
    venue_name: asNullableString(pick.venue_name),
    street_address: asNullableString(pick.street_address),
    is_free: asBoolean(pick.is_free),
    price_text: asNullableString(pick.price_text),
    image_url: asNullableString(pick.image_url),
    description: asTrimmedString(pick.description),
    category: asTrimmedString(pick.category),
    status: asTrimmedString(pick.status),
    verified: asBoolean(pick.verified),
    last_checked_at: asTrimmedString(pick.last_checked_at),
  };
}

export function parsePick(raw: unknown): EventPick | null {
  if (!raw || typeof raw !== "object") return null;
  const pick = raw as Record<string, unknown>;
  const name = asTrimmedString(pick.name);
  const url = asTrimmedString(pick.url);
  const section = asTrimmedString(pick.section);
  if (!name || !url || !section || !SECTIONS.has(section)) return null;

  const estimate = pick.family_of_4_estimate;
  if (estimate !== null && typeof estimate !== "number") return null;

  const costKind = asTrimmedString(pick.cost_kind);
  if (costKind && !COST_KINDS.has(costKind)) return null;

  return {
    name,
    url,
    section: section as IssueSection,
    when: asTrimmedString(pick.when),
    city: asTrimmedString(pick.city),
    address: asTrimmedString(pick.address),
    family_of_4_estimate: estimate,
    cost_math: asTrimmedString(pick.cost_math),
    cost_kind: costKind as CostKind | undefined,
    parking: asTrimmedString(pick.parking),
    food: asTrimmedString(pick.food),
    why: asTrimmedString(pick.why),
    age_gate: asTrimmedString(pick.age_gate),
    ...parseApiFields(pick),
  };
}

function parseIssueFile(file: string): Issue | null {
  if (!ISSUE_FILE.test(file)) return null;

  const filePath = path.join(ISSUES_DIR, file);
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
  return parseIssueData(raw, file);
}

/**
 * Optional `announcement` on an issue. Missing, blank, or incomplete
 * values are ignored so older issues keep parsing.
 */
export function parseAnnouncement(raw: unknown): IssueAnnouncement | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const data = raw as Record<string, unknown>;
  const heading = asTrimmedString(data.heading);
  const body = asTrimmedString(data.body);
  if (!heading || !body) return undefined;
  return { heading, body };
}

/** Parses already-loaded issue JSON; `file` is the `yyyy-mm-dd-slug.json` name. */
export function parseIssueData(raw: unknown, file: string): Issue | null {
  const match = file.match(ISSUE_FILE);
  if (!match || !raw || typeof raw !== "object") return null;

  const data = raw as Record<string, unknown>;
  const date = asTrimmedString(data.date) ?? match[1];
  const title = asTrimmedString(data.title);
  const intro = asTrimmedString(data.intro);
  if (!title || !intro || !Array.isArray(data.picks)) return null;

  const picks = data.picks
    .map(parsePick)
    .filter((pick): pick is EventPick => pick !== null);
  const slug = file.replace(/\.json$/, "");
  const announcement = parseAnnouncement(data.announcement);

  return {
    slug,
    date,
    dateLabel: formatDate(date),
    title,
    intro,
    href: `/issues/${slug}`,
    picks,
    last_checked_at: asTrimmedString(data.last_checked_at),
    ...(announcement ? { announcement } : {}),
  };
}

export function getIssues(): Issue[] {
  if (!fs.existsSync(ISSUES_DIR)) return [];

  return fs
    .readdirSync(ISSUES_DIR)
    .map(parseIssueFile)
    .filter((issue): issue is Issue => issue !== null)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getIssue(slug: string): Issue | undefined {
  return getIssues().find((issue) => issue.slug === slug);
}

export function getLatestIssue(): Issue | undefined {
  return getIssues()[0];
}

export const SECTION_LABELS: Record<IssueSection, string> = {
  "this-weekend": "This weekend",
  "coming-up": "Coming up",
  "free-this-week": "Free this week",
  watch: "Watch",
};

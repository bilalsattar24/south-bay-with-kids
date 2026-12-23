import type { EventPick, Issue } from "@/lib/issues";
import { truncateAtWord } from "@/lib/directory/text";

export const ISSUE_DESCRIPTION_MIN = 145;
export const ISSUE_DESCRIPTION_MAX = 158;

function cleanName(name: string): string {
  return name
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isFree(pick: EventPick): boolean {
  return pick.cost_kind === "free" || pick.section === "free-this-week";
}

function uniqueCleanNames(picks: EventPick[]): string[] {
  const names: string[] = [];
  for (const pick of picks) {
    const name = cleanName(pick.name);
    if (!name || names.includes(name)) continue;
    names.push(name);
  }
  return names;
}

function joinNames(names: string[]): string {
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

function valueHook(issue: Issue): string {
  const hasFree = issue.picks.some(isFree);
  const hasParking = issue.picks.some((pick) => Boolean(pick.parking));
  const hasCosts = issue.picks.some(
    (pick) =>
      Boolean(pick.cost_math) ||
      pick.family_of_4_estimate !== null ||
      Boolean(pick.cost_kind),
  );

  if (hasFree && hasParking && hasCosts) {
    return "Free events, parking notes, and family costs included.";
  }
  if (hasParking && hasCosts) return "Parking notes and family costs for each outing.";
  if (hasFree && hasParking) return "Free events and parking notes for each outing.";
  if (hasFree && hasCosts) return "Free events and family costs for each outing.";
  if (hasParking) return "Parking notes for each outing nearby.";
  if (hasCosts) return "Family costs listed for each outing nearby.";
  if (hasFree) return "Free events for kids around the South Bay.";
  return "Weekend plans for kids around Torrance and the South Bay.";
}

function fits(text: string): boolean {
  return text.length >= ISSUE_DESCRIPTION_MIN && text.length <= ISSUE_DESCRIPTION_MAX;
}

function withRegion(text: string): string {
  const suffixes = [
    " In Torrance and the LA South Bay.",
    " For South Bay, Los Angeles families.",
    " Nearby this weekend.",
  ];
  let next = text;
  for (const suffix of suffixes) {
    if (fits(next)) return next;
    if (next.length >= ISSUE_DESCRIPTION_MIN) break;
    const candidate = `${next.replace(/[.]+$/, "")}.${suffix}`;
    if (candidate.length <= ISSUE_DESCRIPTION_MAX) next = candidate;
  }
  return next;
}

/**
 * Search snippet for an issue page. Built only from that issue's picks:
 * complete event names, a free event when the issue has one, and the
 * parking/cost notes the cards actually carry.
 */
export function issueMetaDescription(issue: Issue): string {
  const weekendNames = uniqueCleanNames(
    issue.picks.filter((pick) => pick.section === "this-weekend"),
  );
  const freeNames = uniqueCleanNames(issue.picks.filter(isFree)).filter(
    (name) => !weekendNames.includes(name),
  );
  const hook = valueHook(issue);
  const pool = [...weekendNames, ...freeNames];

  const candidates: string[] = [];
  for (let count = Math.min(3, pool.length); count >= 1; count -= 1) {
    const names = pool.slice(0, count);
    const extraFree = freeNames.find((name) => !names.includes(name));
    if (extraFree && count < 3) {
      candidates.push(`${joinNames(names)}, plus ${extraFree}. ${hook}`);
    }
    candidates.push(`${joinNames(names)}. ${hook}`);
    candidates.push(`${joinNames(names)} for kids this weekend. ${hook}`);
  }
  candidates.push(`${truncateAtWord(cleanName(issue.title), 72)}. ${hook}`);
  candidates.push(hook);

  for (const candidate of candidates) {
    const padded = withRegion(candidate.replace(/\s+/g, " ").trim());
    if (fits(padded)) return padded;
    if (candidate.length <= ISSUE_DESCRIPTION_MAX && candidate.length >= ISSUE_DESCRIPTION_MIN) {
      return candidate;
    }
  }

  const fallback = withRegion(
    `${truncateAtWord(`${cleanName(issue.title)}. ${hook}`, ISSUE_DESCRIPTION_MAX)}`,
  );
  if (fallback.length > ISSUE_DESCRIPTION_MAX) {
    return truncateAtWord(fallback, ISSUE_DESCRIPTION_MAX);
  }
  return fallback;
}

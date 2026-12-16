import { addDays, isValidDate, weekdayOf } from "@/lib/events/time";
import { parseWhen } from "@/lib/events/when";

/**
 * Document `<title>` for an issue page. The on-page H1 stays the email subject.
 *
 * The date is the Saturday–Sunday the issue covers, taken from `this-weekend`
 * picks (`starts_at` / `ends_at`, or the free-text `when` when those are
 * missing). A start/end span longer than a week is a season (for example
 * "through January") and does not pull in later weekends. When those picks
 * include neither a Saturday nor a Sunday, the weekend is the Saturday on or
 * after the issue send date — or the Saturday before, when the send date is
 * a Sunday.
 *
 * Standard form, always including "the", even when a cross-month range
 * runs a few characters past 65:
 * "Things to Do with Kids in the South Bay This Weekend, Dec 12–13" (63)
 * "Things to Do with Kids in the South Bay This Weekend, Oct 31–Nov 1" (66)
 * (en dash, no spaces around it). Same month drops the repeated month;
 * a month change keeps both ("Jan 31–Feb 1", "Oct 31–Nov 1").
 *
 * A normal weekend label always uses that form. Only a genuinely extreme
 * range (longer than {@link EXTREME_TITLE_LIMIT} characters once prefixed)
 * shortens, and those shortenings still keep "the":
 * 1. Drop "This Weekend".
 * 2. If that is still too long, omit the date.
 *
 * With no resolvable date the title is the standard sentence and no suffix.
 */

const EN_DASH = "\u2013";

const PREFERRED_PREFIX = "Things to Do with Kids in the South Bay This Weekend";
const DROP_WEEKEND_PREFIX = "Things to Do with Kids in the South Bay";

/** Past this, a range is not a normal weekend label. Cross-month titles (66) stay under it. */
const EXTREME_TITLE_LIMIT = 80;

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

/** A range longer than this is a season, not the weekend the issue covers. */
const MAX_RANGE_DAYS = 6;

export type IssueTitleSource = {
  date?: string | null;
  picks?: ReadonlyArray<{
    section?: string;
    starts_at?: string | null;
    ends_at?: string | null;
    when?: string | null;
  }>;
};

export function formatWeekendRange(saturday: string, sunday: string): string | null {
  const start = monthDay(saturday);
  const end = monthDay(sunday);
  if (!start || !end) return null;
  if (start.month === end.month && start.day === end.day) return `${start.month} ${start.day}`;
  if (start.month === end.month) return `${start.month} ${start.day}${EN_DASH}${end.day}`;
  return `${start.month} ${start.day}${EN_DASH}${end.month} ${end.day}`;
}

/** Assembles a title from an already formatted range. `null` means no date. */
export function issueTitleForRange(range: string | null): string {
  if (!range) return PREFERRED_PREFIX;
  const preferred = `${PREFERRED_PREFIX}, ${range}`;
  if ([...preferred].length <= EXTREME_TITLE_LIMIT) return preferred;
  const shorter = `${DROP_WEEKEND_PREFIX}, ${range}`;
  if ([...shorter].length <= EXTREME_TITLE_LIMIT) return shorter;
  return PREFERRED_PREFIX;
}

export function issueDocumentTitle(issue: IssueTitleSource): string {
  const issueDate = validDate(issue.date);
  const covered = coveredWeekendDates(issue, issueDate);
  const saturday = chooseSaturday(covered, issueDate);
  if (!saturday) return issueTitleForRange(null);
  const range = formatWeekendRange(saturday, addDays(saturday, 1));
  return issueTitleForRange(range);
}

function validDate(value: string | null | undefined): string | null {
  return value && isValidDate(value) ? value : null;
}

function calendarDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const match = /^(\d{4}-\d{2}-\d{2})T/.exec(value);
  return validDate(match?.[1]);
}

function monthDay(iso: string): { month: string; day: number } | null {
  if (!isValidDate(iso)) return null;
  const month = Number(iso.slice(5, 7));
  const day = Number(iso.slice(8, 10));
  if (month < 1 || month > 12) return null;
  return { month: MONTHS[month - 1], day };
}

function daysInRange(start: string, end: string | null): string[] {
  if (!end || end <= start) return [start];
  if (end > addDays(start, MAX_RANGE_DAYS)) return [start];
  const days: string[] = [];
  for (let day = start; day <= end; day = addDays(day, 1)) days.push(day);
  return days;
}

function coveredWeekendDates(issue: IssueTitleSource, issueDate: string | null): string[] {
  const dates: string[] = [];
  for (const pick of issue.picks ?? []) {
    if (pick.section !== "this-weekend") continue;
    let start = calendarDate(pick.starts_at);
    let end = calendarDate(pick.ends_at);
    if (!start && pick.when && issueDate) {
      const parsed = parseWhen(pick.when, issueDate);
      if (parsed) {
        start = parsed.startDate;
        end = end ?? parsed.endDate;
      }
    }
    if (!start) continue;
    dates.push(...daysInRange(start, end));
  }
  return dates;
}

function earliestOnOrAfter(dates: string[], anchor: string | null): string | null {
  const sorted = [...new Set(dates)].sort();
  if (!anchor) return sorted[0] ?? null;
  return sorted.find((date) => date >= anchor) ?? sorted[sorted.length - 1] ?? null;
}

/** Saturday of the weekend an issue send date is for. */
function saturdayFromIssueDate(issueDate: string): string {
  const weekday = weekdayOf(issueDate);
  if (weekday === 0) return addDays(issueDate, -1);
  return addDays(issueDate, (6 - weekday) % 7);
}

function chooseSaturday(dates: string[], issueDate: string | null): string | null {
  const saturdays = dates.filter((date) => weekdayOf(date) === 6);
  if (saturdays.length) return earliestOnOrAfter(saturdays, issueDate);
  const sundays = dates.filter((date) => weekdayOf(date) === 0);
  if (sundays.length) {
    const sunday = earliestOnOrAfter(sundays, issueDate);
    return sunday ? addDays(sunday, -1) : null;
  }
  return issueDate ? saturdayFromIssueDate(issueDate) : null;
}

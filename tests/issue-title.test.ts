import { describe, expect, it } from "vitest";
import { getIssues } from "@/lib/issues";
import { formatWeekendRange, issueDocumentTitle, issueTitleForRange } from "@/lib/issue-title";

const PREFERRED = "Things to Do with Kids in the South Bay This Weekend";
const EN_DASH = "\u2013";

function weekend(start: string, end = start) {
  return [
    {
      section: "this-weekend" as const,
      starts_at: `${start}T10:00:00-08:00`,
      ends_at: `${end}T18:00:00-08:00`,
    },
  ];
}

describe("formatWeekendRange", () => {
  it("uses an en dash and drops the repeated month", () => {
    expect(formatWeekendRange("2026-12-12", "2026-12-13")).toBe(`Dec 12${EN_DASH}13`);
  });

  it("keeps both months when the weekend crosses a month", () => {
    expect(formatWeekendRange("2026-10-31", "2026-11-01")).toBe(`Oct 31${EN_DASH}Nov 1`);
    expect(formatWeekendRange("2027-01-31", "2027-02-01")).toBe(`Jan 31${EN_DASH}Feb 1`);
  });
});

describe("issueTitleForRange", () => {
  it("keeps the preferred wording for a same-month weekend", () => {
    const title = issueTitleForRange(`Dec 12${EN_DASH}13`);
    expect(title).toBe(`${PREFERRED}, Dec 12${EN_DASH}13`);
    expect(title.length).toBe(63);
    expect(title).toContain("in the South Bay");
  });

  it("keeps \"the\" on a cross-month weekend even at 66 characters", () => {
    const title = issueTitleForRange(`Oct 31${EN_DASH}Nov 1`);
    expect(title).toBe(`${PREFERRED}, Oct 31${EN_DASH}Nov 1`);
    expect(title.length).toBe(66);
  });

  it("keeps \"the\" for Jan 31–Feb 1", () => {
    const title = issueTitleForRange(`Jan 31${EN_DASH}Feb 1`);
    expect(title).toBe(`${PREFERRED}, Jan 31${EN_DASH}Feb 1`);
    expect(title.length).toBe(66);
  });

  it("drops \"This Weekend\" only for a genuinely extreme range, and still keeps \"the\"", () => {
    const range = `September 30${EN_DASH}October 1 extra`;
    const title = issueTitleForRange(range);
    expect(`${PREFERRED}, ${range}`.length).toBeGreaterThan(80);
    expect(title).toBe(`Things to Do with Kids in the South Bay, ${range}`);
    expect(title).toContain("in the South Bay");
    expect(title.length).toBeLessThanOrEqual(80);
  });

  it("omits a range that cannot fit, and omits a missing date", () => {
    const range = `September 30${EN_DASH}October 1 and still more words here`;
    expect(`Things to Do with Kids in the South Bay, ${range}`.length).toBeGreaterThan(80);
    expect(issueTitleForRange(range)).toBe(PREFERRED);
    expect(issueTitleForRange(null)).toBe(PREFERRED);
  });
});

describe("issueDocumentTitle", () => {
  it("uses the Saturday–Sunday the this-weekend picks cover", () => {
    const title = issueDocumentTitle({
      date: "2026-12-09",
      picks: [
        ...weekend("2026-12-12"),
        ...weekend("2026-12-13"),
        ...weekend("2026-12-11", "2026-12-13"),
      ],
    });
    expect(title).toBe(`${PREFERRED}, Dec 12${EN_DASH}13`);
  });

  it("does not let a Thursday or a later coming-up date widen the weekend", () => {
    const title = issueDocumentTitle({
      date: "2026-11-25",
      picks: [
        ...weekend("2026-11-26"),
        ...weekend("2026-11-28"),
        ...weekend("2026-11-29"),
        {
          section: "coming-up",
          starts_at: "2026-12-05T10:00:00-08:00",
          ends_at: "2026-12-06T18:00:00-08:00",
        },
      ],
    });
    expect(title).toBe(`${PREFERRED}, Nov 28${EN_DASH}29`);
  });

  it("ignores a season that runs for weeks and keeps the opening weekend", () => {
    const title = issueDocumentTitle({
      date: "2026-11-18",
      picks: [
        ...weekend("2026-11-20", "2027-01-03"),
        ...weekend("2026-11-21", "2026-11-22"),
      ],
    });
    expect(title).toBe(`${PREFERRED}, Nov 21${EN_DASH}22`);
  });

  it("reads the free-text when line when structured dates are missing", () => {
    const title = issueDocumentTitle({
      date: "2026-08-22",
      picks: [
        { section: "this-weekend", when: "Saturday, August 22, 4–6 p.m." },
        { section: "this-weekend", when: "Sunday, August 23, 9:00 a.m.–4:30 p.m." },
      ],
    });
    expect(title).toBe(`${PREFERRED}, Aug 22${EN_DASH}23`);
  });

  it("infers Saturday from a Sunday-only listing", () => {
    expect(issueDocumentTitle({ date: "2026-12-09", picks: weekend("2026-12-13") })).toBe(
      `${PREFERRED}, Dec 12${EN_DASH}13`,
    );
  });

  it("falls back to the send date's weekend when events have no weekend day", () => {
    expect(issueDocumentTitle({ date: "2026-12-09", picks: [] })).toBe(
      `${PREFERRED}, Dec 12${EN_DASH}13`,
    );
    expect(issueDocumentTitle({ date: "2026-08-22", picks: weekend("2026-08-21") })).toBe(
      `${PREFERRED}, Aug 22${EN_DASH}23`,
    );
    expect(issueDocumentTitle({ date: "2026-10-05", picks: [] })).toBe(
      `${PREFERRED}, Oct 10${EN_DASH}11`,
    );
    expect(issueDocumentTitle({ date: "2026-12-13", picks: [] })).toBe(
      `${PREFERRED}, Dec 12${EN_DASH}13`,
    );
  });

  it("falls back to a dateless title when nothing resolves", () => {
    expect(issueDocumentTitle({})).toBe(PREFERRED);
    expect(issueDocumentTitle({ date: "soon", picks: [{ section: "this-weekend" }] })).toBe(
      PREFERRED,
    );
  });
});

describe("published issues", () => {
  const expected: Record<string, string> = {
    "2026-08-22-last-rpv-concert-sunday-book-festival": `${PREFERRED}, Aug 22${EN_DASH}23`,
    "2026-08-28-last-pier-concert-lagoon-weekend": `${PREFERRED}, Aug 29${EN_DASH}30`,
    "2026-09-04-last-lagoon-abba-fiesta": `${PREFERRED}, Sep 5${EN_DASH}6`,
    "2026-09-11-selena-beach-movie-volleyball": `${PREFERRED}, Sep 12${EN_DASH}13`,
    "2026-09-18-lion-king-beach-movie-pumpkins": `${PREFERRED}, Sep 19${EN_DASH}20`,
    "2026-09-25-main-street-fair-pumpkins-san-pedro": `${PREFERRED}, Sep 26${EN_DASH}27`,
    "2026-10-02-hometown-fair-scaredown-soar": `${PREFERRED}, Oct 3${EN_DASH}4`,
    "2026-10-05-turtle-day-pumpkins-festa": `${PREFERRED}, Oct 10${EN_DASH}11`,
    "2026-10-07-turtles-stem-fair-fire-trucks": `${PREFERRED}, Oct 10${EN_DASH}11`,
    "2026-10-14-trunk-or-treat-pumpkin-race-sea-scare": `${PREFERRED}, Oct 17${EN_DASH}18`,
    "2026-10-21-scarium-costume-parade-dia-de-muertos": `${PREFERRED}, Oct 24${EN_DASH}25`,
    "2026-10-23-scarium-costume-parade-dia-de-muertos": `${PREFERRED}, Oct 24${EN_DASH}25`,
    "2026-10-28-mall-o-ween-harbor-haunts-dia-de-muertos": `${PREFERRED}, Oct 31${EN_DASH}Nov 1`,
    "2026-10-30-mall-o-ween-harbor-haunts-dia-de-muertos": `${PREFERRED}, Oct 31${EN_DASH}Nov 1`,
    "2026-11-04-snow-santa-dinosaurs-veterans-day": `${PREFERRED}, Nov 7${EN_DASH}8`,
    "2026-11-11-neverland-santa-harvest-faire": `${PREFERRED}, Nov 14${EN_DASH}15`,
    "2026-11-18-santa-helicopter-harbor-glow-hermosa-ferris-wheel": `${PREFERRED}, Nov 21${EN_DASH}22`,
    "2026-11-25-turkey-trots-terranea-tree-santa-float": `${PREFERRED}, Nov 28${EN_DASH}29`,
    "2026-12-02-boat-parade-snow-sledding-hermosa-menorah": `${PREFERRED}, Dec 5${EN_DASH}6`,
    "2026-12-09-king-harbor-boats-snow-day-fireworks": `${PREFERRED}, Dec 12${EN_DASH}13`,
    "2026-12-16-holiday-lights-train-snow-tinker-bell": `${PREFERRED}, Dec 19${EN_DASH}20`,
    "2026-12-23-last-snow-night-christmas-skating-noon-years-eve": `${PREFERRED}, Dec 26${EN_DASH}27`,
    "2026-12-30-noon-year-floats-last-glow-nights": `${PREFERRED}, Jan 2${EN_DASH}3`,
  };

  it("titles every issue for its own weekend and keeps \"the\"", () => {
    const issues = getIssues();
    expect(issues.map((issue) => issue.slug).sort()).toEqual(Object.keys(expected).sort());
    for (const issue of issues) {
      const title = issueDocumentTitle(issue);
      expect(title, issue.slug).toBe(expected[issue.slug]);
      expect(title, issue.slug).toContain("in the South Bay");
      expect(title.length, title).toBeLessThanOrEqual(66);
      expect(title, issue.slug).not.toBe(issue.title);
    }
  });
});

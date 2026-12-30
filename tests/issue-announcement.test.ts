import { describe, expect, it } from "vitest";
import { getIssue, getIssues, parseIssueData } from "@/lib/issues";

const DEC_23_SLUG = "2026-12-23-last-snow-night-christmas-skating-noon-years-eve";
const DEC_30_SLUG = "2026-12-30-noon-year-floats-last-glow-nights";
const ANNOUNCEMENT_SLUGS = new Set([DEC_23_SLUG, DEC_30_SLUG]);

describe("issue announcement", () => {
  it("keeps every existing issue parseable, with announcement optional", () => {
    const issues = getIssues();
    expect(issues.length).toBeGreaterThan(0);
    for (const issue of issues) {
      expect(issue.title).toBeTruthy();
      expect(issue.picks.length).toBeGreaterThan(0);
      if (!ANNOUNCEMENT_SLUGS.has(issue.slug)) {
        expect(issue.announcement).toBeUndefined();
      }
    }
  });

  it("loads the December 23 directory announcement with the exact heading and directory URL", () => {
    const issue = getIssue(DEC_23_SLUG);
    expect(issue).toBeDefined();
    expect(issue!.announcement?.heading).toBe(
      "New: a directory of kid-friendly businesses in the South Bay",
    );
    expect(issue!.announcement?.body).toContain("72 kid-friendly businesses");
    expect(issue!.announcement?.body).toContain("southbaywithkids.com/directory");
    expect(issue!.announcement?.body).toContain(
      "reply to this email and tell us",
    );
  });

  it("ignores a blank or incomplete announcement instead of dropping the issue", () => {
    const file = "2026-01-07-sample-issue.json";
    const base = {
      date: "2026-01-07",
      title: "Sample",
      intro: "A short intro for a sample issue used only in tests.",
      picks: [
        {
          name: "Park day",
          url: "https://example.com/park",
          section: "this-weekend",
          family_of_4_estimate: 0,
        },
      ],
    };

    expect(parseIssueData(base, file)?.announcement).toBeUndefined();
    expect(
      parseIssueData({ ...base, announcement: { heading: "Hi" } }, file)
        ?.announcement,
    ).toBeUndefined();
    expect(
      parseIssueData(
        {
          ...base,
          announcement: { heading: "Hello", body: "See the directory." },
        },
        file,
      )?.announcement,
    ).toEqual({ heading: "Hello", body: "See the directory." });
  });
});

import { describe, expect, it } from "vitest";
import {
  ISSUE_DESCRIPTION_MAX,
  ISSUE_DESCRIPTION_MIN,
  issueMetaDescription,
} from "@/lib/issue-description";
import { getIssues } from "@/lib/issues";

describe("issueMetaDescription", () => {
  it("writes a 145–158 character snippet for every published issue", () => {
    const issues = getIssues();
    expect(issues.length).toBeGreaterThan(0);

    for (const issue of issues) {
      const description = issueMetaDescription(issue);
      expect(description.length, `${issue.slug}: ${description}`).toBeGreaterThanOrEqual(
        ISSUE_DESCRIPTION_MIN,
      );
      expect(description.length, `${issue.slug}: ${description}`).toBeLessThanOrEqual(
        ISSUE_DESCRIPTION_MAX,
      );
      expect(description, issue.slug).not.toBe(issue.intro);
      expect(issue.intro.length, issue.slug).toBeGreaterThan(200);
    }
  });

  it("grounds the snippet in that issue's events and parent hooks", () => {
    const issue = getIssues().find(
      (item) => item.slug === "2026-12-16-holiday-lights-train-snow-tinker-bell",
    );
    expect(issue).toBeDefined();
    const description = issueMetaDescription(issue!);
    expect(description).toContain("Holiday Lights Train at Wilson Park");
    expect(description.toLowerCase()).toMatch(/free events|parking notes|family costs/);
    expect(description).not.toMatch(/Cards below/);
  });
});

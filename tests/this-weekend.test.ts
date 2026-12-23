import { describe, expect, it } from "vitest";
import { getIssues, getLatestIssue } from "@/lib/issues";
import { issueDocumentTitle } from "@/lib/issue-title";
import sitemap from "@/app/sitemap";

describe("this weekend", () => {
  it("uses the newest dated issue and keeps that issue in the archive list", () => {
    const issues = getIssues();
    const latest = getLatestIssue();
    expect(latest?.slug).toBe(issues[0]?.slug);
    expect(latest?.href.startsWith("/issues/")).toBe(true);
    expect(issueDocumentTitle(latest ?? {})).toContain("the South Bay");
  });

  it("lists /this-weekend and the dated issue URLs in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    const latest = getLatestIssue();
    expect(urls).toContain("https://www.southbaywithkids.com/this-weekend");
    if (latest) {
      expect(urls).toContain(`https://www.southbaywithkids.com${latest.href}`);
    }
  });
});

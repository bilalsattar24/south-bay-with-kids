import { describe, expect, it } from "vitest";
import { getIssue, getIssues } from "@/lib/issues";
import { archiveJsonLd, homeJsonLd, issueJsonLd } from "@/lib/schema";

describe("home JSON-LD", () => {
  it("describes the organization and site as the Los Angeles South Bay", () => {
    const data = homeJsonLd();
    const types = data["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["Organization", "WebSite"]);
    const encoded = JSON.stringify(data);
    expect(encoded).toContain("Torrance");
    expect(encoded).toContain("South Bay, Los Angeles, CA");
    expect(encoded).toContain("Los Angeles County, California");
    expect(encoded).not.toContain("San Francisco");
  });
});

describe("archive JSON-LD", () => {
  it("uses CollectionPage and BreadcrumbList", () => {
    const data = archiveJsonLd(getIssues());
    const types = data["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["CollectionPage", "BreadcrumbList"]);
  });
});

describe("issue JSON-LD", () => {
  it("uses Article and BreadcrumbList and skips Event arrays", () => {
    const issue = getIssue("2026-12-16-holiday-lights-train-snow-tinker-bell");
    expect(issue).toBeDefined();
    const data = issueJsonLd(issue!);
    const types = data["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["Article", "BreadcrumbList"]);
    expect(JSON.stringify(data)).not.toContain('"@type":"Event"');
    expect(data["@graph"][0]).toMatchObject({
      headline: issue!.title,
      datePublished: issue!.date,
    });
  });
});

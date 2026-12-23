import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import {
  HOME_DESCRIPTION,
  HOME_H1,
  HOME_INTRO,
  HOME_TITLE,
  WEEKLY_EMAIL_DESCRIPTION,
  WEEKLY_EMAIL_FINE_PRINT,
  SIGNUP_LABEL,
} from "@/lib/site";

const BANNED = [
  "wednesday letter",
  "wednesday finds",
  "past wednesdays",
  "free wednesday",
  "wednesday note",
  "get the wednesday",
  "lands wednesday",
  "wednesday mornings",
];

function sourceFiles(entry: string): string[] {
  const full = path.join(process.cwd(), entry);
  if (!fs.existsSync(full)) return [];
  const stat = fs.statSync(full);
  if (stat.isFile()) return [full];
  return fs.readdirSync(full).flatMap((name) => sourceFiles(path.join(entry, name)));
}

describe("homepage metadata copy", () => {
  it("uses the exact search title and a 140–160 character description", () => {
    expect(HOME_TITLE).toBe(
      "South Bay with Kids: Things to Do with Kids in Torrance & the South Bay",
    );
    expect(HOME_DESCRIPTION.length).toBeGreaterThanOrEqual(140);
    expect(HOME_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(HOME_DESCRIPTION.toLowerCase()).toContain("kids' events");
    expect(HOME_DESCRIPTION.toLowerCase()).toContain("weekend things to do");
    expect(HOME_DESCRIPTION).toContain("Torrance");
    expect(HOME_DESCRIPTION).toContain("the South Bay");
  });

  it("uses a regional H1 and names the LA South Bay cities", () => {
    expect(HOME_H1).toBe(
      "Things to Do with Kids in Torrance & the South Bay (LA)",
    );
    for (const city of [
      "Torrance",
      "Redondo Beach",
      "Manhattan Beach",
      "Hermosa Beach",
      "Palos Verdes",
      "El Segundo",
    ]) {
      expect(HOME_INTRO).toContain(city);
    }
  });
});

describe("weekly email wording", () => {
  it("keeps the subscribe promise and the Wednesday send day in the fine print", () => {
    expect(SIGNUP_LABEL).toBe("Get the free weekly email");
    expect(WEEKLY_EMAIL_DESCRIPTION).toMatch(/free weekly email/i);
    expect(WEEKLY_EMAIL_DESCRIPTION).not.toMatch(/wednesday/i);
    expect(WEEKLY_EMAIL_FINE_PRINT).toBe(
      "Free. One email a week, on Wednesday. Unsubscribe anytime.",
    );
  });

  it("does not sell the email as a Wednesday letter", () => {
    const files = [
      ...sourceFiles("app"),
      ...sourceFiles("components"),
      ...sourceFiles("lib/site.ts"),
      ...sourceFiles("lib/directory/categories.ts"),
    ].filter((file) => file.endsWith(".ts") || file.endsWith(".tsx"));

    const hits: string[] = [];
    for (const file of files) {
      const text = fs.readFileSync(file, "utf8").toLowerCase();
      for (const phrase of BANNED) {
        if (text.includes(phrase)) hits.push(`${path.relative(process.cwd(), file)}: ${phrase}`);
      }
    }
    expect(hits).toEqual([]);
  });
});

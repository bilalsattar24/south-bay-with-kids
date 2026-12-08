import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { WEEKLY_EMAIL_DESCRIPTION, WEEKLY_EMAIL_FINE_PRINT, SIGNUP_LABEL } from "@/lib/site";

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

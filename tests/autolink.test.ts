import { describe, expect, it } from "vitest";
import { loadDirectory } from "@/lib/directory/load";
import { linkVenueMentions } from "@/lib/directory/autolink";

const listings = loadDirectory().listings;

function hrefs(text: string) {
  return linkVenueMentions(text, listings)
    .filter((part) => part.type === "link")
    .map((part) => (part.type === "link" ? part.href : ""));
}

describe("linkVenueMentions", () => {
  it("links Madrona Marsh and Cabrillo Marine Aquarium to their directory pages", () => {
    expect(hrefs("Live turtles at Madrona Marsh, then Cabrillo Marine Aquarium.")).toEqual([
      "/directory/museums-aquariums-and-attractions/madrona-marsh-preserve-and-nature-center",
      "/directory/museums-aquariums-and-attractions/cabrillo-marine-aquarium",
    ]);
  });

  it("leaves existing markdown links, HTML anchors, and URLs alone", () => {
    const markdown = "See [Madrona Marsh](https://example.com/marsh) this week.";
    expect(hrefs(markdown)).toEqual([]);
    expect(linkVenueMentions(markdown, listings).map((part) => part.value).join("")).toBe(
      markdown,
    );

    const html = 'Visit <a href="https://example.com">Cabrillo Marine Aquarium</a> today.';
    expect(hrefs(html)).toEqual([]);
    expect(linkVenueMentions(html, listings).map((part) => part.value).join("")).toBe(html);

    const url = "Details: https://www.cabrillomarineaquarium.org/visit";
    expect(linkVenueMentions(url, listings).every((part) => part.type === "text")).toBe(
      true,
    );
  });

  it("does not invent links for venues that are not in the directory", () => {
    expect(hrefs("Aquarium of the Pacific and South Coast Botanic Garden.")).toEqual([]);
  });
});

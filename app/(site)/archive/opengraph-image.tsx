import { ogImageResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";

export const alt =
  "Past issues of South Bay with Kids: weekend things to do with kids in Torrance and the South Bay, Los Angeles.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function ArchiveOpenGraphImage() {
  return ogImageResponse({
    title: "Past issues: things to do with kids in the South Bay",
    footer: "Torrance, the beach cities, Palos Verdes, and nearby",
  });
}

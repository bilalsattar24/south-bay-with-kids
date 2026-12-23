import { ogImageResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";
import { WEEKLY_EMAIL_DESCRIPTION } from "@/lib/site";

export const alt = WEEKLY_EMAIL_DESCRIPTION;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function AboutOpenGraphImage() {
  return ogImageResponse({
    title: "A free weekly email for parents in Torrance and the South Bay",
    footer: "Written from the Los Angeles South Bay",
  });
}

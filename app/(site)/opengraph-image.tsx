import { ogImageResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";
import { HOME_DESCRIPTION } from "@/lib/site";

export const alt = HOME_DESCRIPTION;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function HomeOpenGraphImage() {
  return ogImageResponse({
    title: "Things to do with kids in Torrance and the South Bay",
    footer: "A free weekly email for South Bay, Los Angeles families",
  });
}

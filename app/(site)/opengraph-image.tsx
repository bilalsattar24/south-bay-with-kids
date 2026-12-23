import { ogImageResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";
import { HOME_DESCRIPTION, HOME_H1 } from "@/lib/site";

export const alt = HOME_DESCRIPTION;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function HomeOpenGraphImage() {
  return ogImageResponse({
    title: HOME_H1,
    footer: "A free weekly email for South Bay, Los Angeles families",
  });
}

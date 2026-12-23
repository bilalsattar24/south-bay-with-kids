export const SITE_URL = "https://www.southbaywithkids.com";
export const SITE_NAME = "South Bay with Kids";

/** Homepage `<title>`. Set with `title.absolute` so the root template does not append a suffix. */
export const HOME_TITLE =
  "South Bay with Kids: Things to Do with Kids in Torrance & the South Bay";

/** Homepage meta description. 140–160 characters. */
export const HOME_DESCRIPTION =
  "Kids' events and weekend things to do in Torrance and the South Bay. A free weekly roundup of festivals, outings, and local plans for families nearby.";

/** Visible homepage H1. The header keeps the brand masthead. */
export const HOME_H1 =
  "Things to Do with Kids in Torrance & the South Bay (LA)";

export const HOME_INTRO =
  "Weekend plans for kids in Torrance, Redondo Beach, Manhattan Beach, Hermosa Beach, Palos Verdes, and El Segundo. A free weekly email, in your inbox before the weekend.";

export const SIGNUP_LABEL = "Get the free weekly email";

export const WEEKLY_EMAIL_EYEBROW = "A free weekly email";

export const WEEKLY_EMAIL_SUB = "A free weekly email, in your inbox before the weekend.";

export const WEEKLY_EMAIL_PROMISE =
  "What's happening for kids near Torrance and the South Bay, in your inbox before the weekend.";

export const WEEKLY_EMAIL_DESCRIPTION =
  "A free weekly email of what's happening for kids near Torrance and the South Bay, in your inbox before the weekend.";

export const WEEKLY_EMAIL_BEATS = "Three short beats in one free weekly email.";

export const WEEKLY_EMAIL_FINE_PRINT =
  "Free. One email a week, on Wednesday. Unsubscribe anytime.";

export const SITE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/this-weekend", label: "This weekend" },
  { href: "/directory", label: "Directory" },
  { href: "/guides", label: "Guides" },
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

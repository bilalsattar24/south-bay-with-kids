export const SITE_URL = "https://www.southbaywithkids.com";
export const SITE_NAME = "South Bay with Kids";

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
  { href: "/directory", label: "Directory" },
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

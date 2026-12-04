export const SITE_URL = "https://www.southbaywithkids.com";
export const SITE_NAME = "South Bay with Kids";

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

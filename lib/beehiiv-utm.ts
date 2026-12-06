/** UTM keys Beehiiv's v3 loader reads off the host page URL. */
export const BEEHIIV_UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export const BEEHIIV_SUBSCRIBE_URL =
  "https://south-bay-with-kids.beehiiv.com/subscribe";

const BEEHIIV_FORM_HOST = "subscribe-forms.beehiiv.com";

export function utmParamsFromSearch(search: string): Record<string, string> {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const utm: Record<string, string> = {};
  for (const key of BEEHIIV_UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) utm[key] = value;
  }
  return utm;
}

/**
 * Append page UTMs the iframe URL does not already have.
 * Existing query text is left untouched: Beehiiv double-encodes `referrer`,
 * and re-serializing the URL would change that value.
 */
export function withUtmParams(url: string, search: string): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }

  const missing = Object.entries(utmParamsFromSearch(search)).filter(
    ([key]) => !parsed.searchParams.has(key),
  );
  if (missing.length === 0) return url;

  const addition = missing
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");
  const hashIndex = url.indexOf("#");
  const joiner = url.slice(0, hashIndex === -1 ? url.length : hashIndex).includes("?")
    ? "&"
    : "?";
  if (hashIndex === -1) return `${url}${joiner}${addition}`;
  return `${url.slice(0, hashIndex)}${joiner}${addition}${url.slice(hashIndex)}`;
}

export function beehiivSubscribeHref(search: string): string {
  const url = new URL(BEEHIIV_SUBSCRIBE_URL);
  for (const [key, value] of Object.entries(utmParamsFromSearch(search))) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}

let iframeSrcPatched = false;

/**
 * Beehiiv's loader copies utm_source, utm_medium, and utm_campaign onto the
 * iframe, and stores utm_term and utm_content without copying them. Patch the
 * iframe src setter so those missing keys are on the URL before it loads.
 */
export function installBeehiivIframeUtmPassthrough(): void {
  if (iframeSrcPatched || typeof window === "undefined") return;
  const descriptor = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "src");
  if (!descriptor?.set || !descriptor.get) return;
  iframeSrcPatched = true;

  Object.defineProperty(HTMLIFrameElement.prototype, "src", {
    configurable: true,
    enumerable: descriptor.enumerable,
    get(this: HTMLIFrameElement) {
      return descriptor.get!.call(this);
    },
    set(this: HTMLIFrameElement, value: string) {
      const raw = String(value);
      let next = raw;
      try {
        if (new URL(raw).hostname === BEEHIIV_FORM_HOST) {
          next = withUtmParams(raw, window.location.search);
        }
      } catch {
        next = raw;
      }
      descriptor.set!.call(this, next);
    },
  });
}

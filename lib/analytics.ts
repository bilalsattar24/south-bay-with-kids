export const GA_MEASUREMENT_ID = "G-LPR1XVGCB9";

export const FORM_LOCATIONS = [
  "homepage",
  "issue",
  "directory_index",
  "directory_category",
  "directory_listing",
  "subscribe",
  "this_weekend",
  "guides_index",
  "guide",
] as const;

export type FormLocation = (typeof FORM_LOCATIONS)[number];

export type OutboundLinkType = "website" | "phone";

export type SignupTrackerState = {
  at: number;
  location: string;
};

export function signUpParams(formLocation: FormLocation) {
  return {
    method: "beehiiv",
    form_location: formLocation,
  } as const;
}

export function outboundClickParams(
  businessName: string,
  category: string,
  linkType: OutboundLinkType,
) {
  return {
    business_name: businessName,
    category,
    link_type: linkType,
  } as const;
}

export function isBeehiivOrigin(origin: string): boolean {
  try {
    const hostname = new URL(origin).hostname;
    return hostname === "beehiiv.com" || hostname.endsWith(".beehiiv.com");
  } catch {
    return false;
  }
}

function asRecord(data: unknown): Record<string, unknown> | null {
  if (typeof data === "string") {
    try {
      return asRecord(JSON.parse(data));
    } catch {
      return null;
    }
  }
  if (!data || typeof data !== "object") return null;
  return data as Record<string, unknown>;
}

/**
 * Beehiiv's v3 loader treats these iframe messages as a completed signup:
 * `beehiiv:submitted` (sets the subscribed cookie), `beehiiv:success-toast`
 * (shows the confirmation), and `beehiiv:redirect` (sends the visitor to the
 * thank-you URL). Sizing and load messages are not signups.
 */
const BEEHIIV_SIGNUP_TYPES = new Set([
  "beehiiv:submitted",
  "beehiiv:success-toast",
  "beehiiv:redirect",
]);

export function isBeehiivSignupSuccess(origin: string, data: unknown): boolean {
  if (!isBeehiivOrigin(origin)) return false;
  const record = asRecord(data);
  const type = record?.type;
  if (typeof type !== "string" || !BEEHIIV_SIGNUP_TYPES.has(type)) return false;
  if (type === "beehiiv:redirect") {
    return typeof record?.url === "string" && record.url.length > 0;
  }
  return true;
}

const SIGNUP_DEDUPE_MS = 2000;

export function shouldTrackSignup(
  state: SignupTrackerState,
  location: FormLocation,
  now: number,
): { track: boolean; state: SignupTrackerState } {
  if (state.location === location && now - state.at < SIGNUP_DEDUPE_MS) {
    return { track: false, state };
  }
  return { track: true, state: { at: now, location } };
}

let signupTracker: SignupTrackerState = { at: 0, location: "" };

export function noteSignup(location: FormLocation, now = Date.now()): boolean {
  const next = shouldTrackSignup(signupTracker, location, now);
  signupTracker = next.state;
  return next.track;
}

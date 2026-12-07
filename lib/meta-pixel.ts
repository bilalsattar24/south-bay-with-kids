import type { FormLocation } from "@/lib/analytics";

const PIXEL_ID_PATTERN = /^\d{5,20}$/;

export function metaPixelId(
  raw: string | undefined = process.env.NEXT_PUBLIC_META_PIXEL_ID,
): string | null {
  const id = raw?.trim();
  if (!id || !PIXEL_ID_PATTERN.test(id)) return null;
  return id;
}

export function metaSignupParams(formLocation: FormLocation) {
  return {
    content_name: "newsletter",
    form_location: formLocation,
  } as const;
}

/**
 * Standard Meta base snippet: defines fbq, inits the pixel, fires PageView.
 * The guard makes a second run (React can execute an SSR script again on
 * hydrate) a no-op, so a hard load sends one PageView.
 */
export function metaPixelBootstrap(pixelId: string): string {
  return `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
if(!window.__sbwkMetaPixel){window.__sbwkMetaPixel=1;
fbq('init', '${pixelId}');
fbq('track', 'PageView');}`;
}

type Fbq = ((...args: ["track", string, Record<string, string>?] | ["init", string]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: Fbq;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export function trackMetaSignup(formLocation: FormLocation): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  const params = metaSignupParams(formLocation);
  window.fbq("track", "Lead", { ...params });
  window.fbq("track", "CompleteRegistration", { ...params });
}

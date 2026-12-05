"use client";

import { sendGAEvent } from "@next/third-parties/google";
import Script from "next/script";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  isBeehiivSignupSuccess,
  noteSignup,
  signUpParams,
  type FormLocation,
} from "@/lib/analytics";
import {
  beehiivSubscribeHref,
  BEEHIIV_SUBSCRIBE_URL,
  installBeehiivIframeUtmPassthrough,
} from "@/lib/beehiiv-utm";
import { trackMetaSignup } from "@/lib/meta-pixel";

const BEEHIIV_FORM_ID = "79e8c1ec-daf4-4a78-918f-c5aa238e2422";
const BEEHIIV_LOADER_SRC = "https://subscribe-forms.beehiiv.com/v3/loader.js";
const EMBED_TIMEOUT_MS = 5000;

function SubscribeFallbackLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="inline-flex h-12 items-center justify-center rounded-xl bg-clay px-5 text-base font-medium text-white hover:bg-clay-deep focus:outline-none focus:ring-2 focus:ring-clay/40 focus:ring-offset-2 focus:ring-offset-paper"
    >
      Get the Wednesday letter
    </a>
  );
}

export function SignupForm({ formLocation }: { formLocation: FormLocation }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [embedFailed, setEmbedFailed] = useState(false);
  const [fallbackHref, setFallbackHref] = useState(BEEHIIV_SUBSCRIBE_URL);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (!isBeehiivSignupSuccess(event.origin, event.data)) return;
      if (!noteSignup(formLocation)) return;
      sendGAEvent("event", "sign_up", signUpParams(formLocation));
      trackMetaSignup(formLocation);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [formLocation]);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // The loader reads the page URL. This adds utm_term and utm_content, which
    // it stores but does not copy onto the iframe, before that iframe loads.
    installBeehiivIframeUtmPassthrough();

    function failEmbed() {
      setFallbackHref(beehiivSubscribeHref(window.location.search));
      setEmbedFailed(true);
    }

    // Beehiiv inserts the iframe next to this tag. next/script appends to
    // document.body, so the form-id script has to live in this slot.
    const script = document.createElement("script");
    script.src = BEEHIIV_LOADER_SRC;
    script.async = true;
    script.setAttribute("data-beehiiv-form", BEEHIIV_FORM_ID);
    script.onerror = () => failEmbed();

    const observer = new MutationObserver(() => {
      if (host.querySelector("iframe")) setEmbedFailed(false);
    });
    observer.observe(host, { childList: true, subtree: true });

    const timer = window.setTimeout(() => {
      if (!host.querySelector("iframe")) failEmbed();
    }, EMBED_TIMEOUT_MS);

    host.appendChild(script);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      host.replaceChildren();
    };
  }, []);

  return (
    <div data-form-location={formLocation} className="signup-slot">
      <div className="signup-slot-box">
        <div ref={hostRef} className={embedFailed ? "hidden" : "signup-embed"} />
        {embedFailed ? <SubscribeFallbackLink href={fallbackHref} /> : null}
        <noscript>
          <SubscribeFallbackLink href={BEEHIIV_SUBSCRIBE_URL} />
        </noscript>
      </div>
      <Script src={BEEHIIV_LOADER_SRC} strategy="afterInteractive" />
    </div>
  );
}

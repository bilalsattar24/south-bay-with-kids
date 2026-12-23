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
import { SIGNUP_LABEL } from "@/lib/site";

const BEEHIIV_FORM_ID = "79e8c1ec-daf4-4a78-918f-c5aa238e2422";
const BEEHIIV_LOADER_SRC = "https://subscribe-forms.beehiiv.com/v3/loader.js";
const EMBED_TIMEOUT_MS = 4000;

function NoscriptSignupLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="inline-flex h-12 items-center justify-center rounded-xl bg-clay px-5 text-base font-medium text-white hover:bg-clay-deep focus:outline-none focus:ring-2 focus:ring-clay/40 focus:ring-offset-2 focus:ring-offset-paper"
    >
      {label}
    </a>
  );
}

function EmbedTroubleLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="mt-3 inline-flex text-base font-medium text-clay underline decoration-clay/40 underline-offset-4 hover:text-clay-deep focus:outline-none focus:ring-2 focus:ring-clay/40 focus:ring-offset-2 focus:ring-offset-paper"
    >
      Having trouble? Sign up here
    </a>
  );
}

/** The loader keeps the iframe in a 0-height wrapper until the form reports its size. */
function embedIsVisible(host: HTMLElement | null): boolean {
  if (!host) return false;
  const iframe = host.querySelector("iframe");
  if (!(iframe instanceof HTMLIFrameElement)) return false;
  const box = iframe.getBoundingClientRect();
  let node: HTMLElement | null = iframe.parentElement;
  while (node && node !== host.parentElement) {
    const style = window.getComputedStyle(node);
    const clips =
      style.overflow === "hidden" || style.overflowY === "hidden";
    if (clips && node.getBoundingClientRect().height < 80) return false;
    node = node.parentElement;
  }
  return box.height >= 80 && box.width >= 160;
}

export function SignupForm({
  formLocation,
  fallbackLabel = SIGNUP_LABEL,
}: {
  formLocation: FormLocation;
  fallbackLabel?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [embedReady, setEmbedReady] = useState(false);
  const [embedFailed, setEmbedFailed] = useState(false);
  const [fallbackHref, setFallbackHref] = useState(BEEHIIV_SUBSCRIBE_URL);

  useEffect(() => {
    setFallbackHref(beehiivSubscribeHref(window.location.search));
  }, []);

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

    function markReady() {
      setEmbedReady(true);
      setEmbedFailed(false);
    }

    function failEmbed() {
      if (embedIsVisible(host)) {
        markReady();
        return;
      }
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
      if (embedIsVisible(host)) markReady();
    });
    observer.observe(host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });

    const timer = window.setTimeout(failEmbed, EMBED_TIMEOUT_MS);

    host.appendChild(script);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      host.replaceChildren();
    };
  }, []);

  const showPlaceholder = !embedReady || embedFailed;

  return (
    <div data-form-location={formLocation} className="signup-slot">
      <div
        className={
          embedFailed
            ? "signup-slot-box is-fallback"
            : embedReady
              ? "signup-slot-box is-ready"
              : "signup-slot-box"
        }
      >
        {showPlaceholder ? (
          <div className="signup-placeholder">
            {embedFailed ? (
              <NoscriptSignupLink href={fallbackHref} label={fallbackLabel} />
            ) : (
              <>
                <p className="signup-placeholder-status">Loading the signup form…</p>
                <NoscriptSignupLink href={fallbackHref} label={fallbackLabel} />
              </>
            )}
          </div>
        ) : null}
        <div
          ref={hostRef}
          className={embedReady && !embedFailed ? "signup-embed" : "signup-embed is-pending"}
          aria-hidden={!embedReady || embedFailed}
        />
        <noscript>
          <NoscriptSignupLink href={BEEHIIV_SUBSCRIBE_URL} label={fallbackLabel} />
        </noscript>
      </div>
      {embedFailed ? <EmbedTroubleLink href={fallbackHref} /> : null}
      <Script src={BEEHIIV_LOADER_SRC} strategy="afterInteractive" />
    </div>
  );
}

"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { metaPixelBootstrap } from "@/lib/meta-pixel";

export function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();
  const seenPath = useRef<string | null>(null);

  useEffect(() => {
    // The bootstrap snippet already fires PageView for the document load.
    // Ignore the repeat effect run for that same path, then fire on navigations.
    if (seenPath.current === pathname) return;
    const isDocumentLoad = seenPath.current === null;
    seenPath.current = pathname;
    if (isDocumentLoad) return;
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {metaPixelBootstrap(pixelId)}
      </Script>
      <noscript>
        {/* Meta's required no-JS pixel. next/image cannot sit inside noscript. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}

import { metaPixelBootstrap } from "@/lib/meta-pixel";

/**
 * Parser-run pixel. next/script afterInteractive only injects this from a
 * useEffect, so a hard load that never finishes hydrating sends nothing.
 * A script in the document runs before React, and the stub queues PageView
 * until fbevents.js arrives.
 */
export function MetaPixelScript({ pixelId }: { pixelId: string }) {
  return (
    <>
      <script
        id="meta-pixel"
        dangerouslySetInnerHTML={{ __html: metaPixelBootstrap(pixelId) }}
      />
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

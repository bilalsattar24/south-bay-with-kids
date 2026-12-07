"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function MetaPixel() {
  const pathname = usePathname();
  const seenPath = useRef<string | null>(null);

  useEffect(() => {
    // The document script already fires PageView for this load.
    // Later path changes are client navigations, which do not rerun that script.
    if (seenPath.current === pathname) return;
    const isDocumentLoad = seenPath.current === null;
    seenPath.current = pathname;
    if (isDocumentLoad) return;
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return null;
}

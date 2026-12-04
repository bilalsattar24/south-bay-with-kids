"use client";

import type { ReactNode } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { outboundClickParams, type OutboundLinkType } from "@/lib/analytics";

export function TrackedListingLink({
  href,
  businessName,
  category,
  linkType,
  className,
  children,
}: {
  href: string;
  businessName: string;
  category: string;
  linkType: OutboundLinkType;
  className?: string;
  children: ReactNode;
}) {
  const external = linkType === "website";
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => {
        sendGAEvent(
          "event",
          "outbound_click",
          outboundClickParams(businessName, category, linkType),
        );
      }}
    >
      {children}
    </a>
  );
}

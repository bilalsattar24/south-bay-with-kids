import Link from "next/link";
import { linkVenueMentions } from "@/lib/directory/autolink";
import type { Listing } from "@/lib/directory/types";

export function LinkedText({
  text,
  listings,
}: {
  text: string;
  listings: readonly Listing[];
}) {
  const parts = linkVenueMentions(text, listings);
  return (
    <>
      {parts.map((part, index) =>
        part.type === "link" ? (
          <Link
            key={`${part.href}-${index}`}
            href={part.href}
            className="text-clay underline decoration-clay/70 underline-offset-2 hover:text-clay-deep"
          >
            {part.value}
          </Link>
        ) : (
          <span key={`text-${index}`}>{part.value}</span>
        ),
      )}
    </>
  );
}

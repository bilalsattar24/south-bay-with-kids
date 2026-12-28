import type { ReactNode } from "react";
import Link from "next/link";
import { LinkedText } from "@/components/LinkedText";
import type { Listing } from "@/lib/directory/types";
import type { IssueAnnouncement as IssueAnnouncementData } from "@/lib/issues";

const DIRECTORY_MENTION =
  /(?:https?:\/\/)?(?:www\.)?southbaywithkids\.com\/directory\/?/gi;

function AnnouncementText({
  text,
  listings,
}: {
  text: string;
  listings: readonly Listing[];
}) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let matchIndex = 0;

  for (const match of text.matchAll(DIRECTORY_MENTION)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      nodes.push(
        <LinkedText
          key={`text-${matchIndex}`}
          text={text.slice(lastIndex, index)}
          listings={listings}
        />,
      );
    }
    nodes.push(
      <Link
        key={`directory-${matchIndex}`}
        href="/directory"
        className="text-clay underline decoration-clay/70 underline-offset-2 hover:text-clay-deep"
      >
        {match[0]}
      </Link>,
    );
    lastIndex = index + match[0].length;
    matchIndex += 1;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <LinkedText
        key="text-end"
        text={text.slice(lastIndex)}
        listings={listings}
      />,
    );
  }

  return <>{nodes}</>;
}

export function IssueAnnouncement({
  announcement,
  listings,
}: {
  announcement: IssueAnnouncementData;
  listings: readonly Listing[];
}) {
  return (
    <section
      aria-labelledby="issue-announcement-heading"
      className="mt-12 rounded-2xl border border-clay-soft bg-white/70 px-5 py-6"
    >
      <h2
        id="issue-announcement-heading"
        className="font-display text-3xl tracking-tight text-ink"
      >
        {announcement.heading}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
        {announcement.body.split(/\n\n+/).map((paragraph) => (
          <p key={paragraph}>
            <AnnouncementText text={paragraph} listings={listings} />
          </p>
        ))}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import { LinkedText } from "@/components/LinkedText";
import { RelatedBlock } from "@/components/RelatedBlock";
import { NewsletterSignup } from "@/components/directory/NewsletterSignup";
import { PickCard } from "@/components/PickCard";
import type { FormLocation } from "@/lib/analytics";
import { getDirectory } from "@/lib/directory/load";
import { relatedForIssue } from "@/lib/related";
import {
  ISSUE_SECTIONS,
  SECTION_LABELS,
  type Issue,
} from "@/lib/issues";

export function IssueArticle({
  issue,
  eyebrow,
  footer,
  formLocation = "issue",
}: {
  issue: Issue;
  eyebrow?: string;
  footer?: ReactNode;
  formLocation?: FormLocation;
}) {
  const sections = ISSUE_SECTIONS.filter((section) =>
    issue.picks.some((pick) => pick.section === section),
  );
  const listings = getDirectory().listings;
  const related = relatedForIssue(issue, listings);

  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-medium tracking-wide text-clay">
        {eyebrow ?? issue.dateLabel}
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">
        {issue.title}
      </h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
        {issue.intro.split(/\n\n+/).map((paragraph) => (
          <p key={paragraph}>
            <LinkedText text={paragraph} listings={listings} />
          </p>
        ))}
      </div>

      {sections.map((section) => {
        const picks = issue.picks.filter((pick) => pick.section === section);
        return (
          <section key={section} className="mt-12">
            <h2 className="font-display text-3xl tracking-tight text-ink">
              {SECTION_LABELS[section]}
            </h2>
            <div className="mt-6 space-y-5">
              {picks.map((pick) => (
                <PickCard key={`${pick.section}-${pick.url}`} pick={pick} />
              ))}
            </div>
          </section>
        );
      })}

      {footer}

      <RelatedBlock venues={related.venues} guides={related.guides} />

      <div className="mt-12">
        <NewsletterSignup formLocation={formLocation} />
      </div>

      <p className="mt-8 text-sm text-ink-soft">
        <Link href="/archive" className="text-clay hover:text-clay-deep">
          All issues
        </Link>
      </p>
    </main>
  );
}

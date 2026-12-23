import type { Metadata } from "next";
import Link from "next/link";
import { IssueArticle } from "@/components/IssueArticle";
import { issueMetaDescription } from "@/lib/issue-description";
import { issueDocumentTitle } from "@/lib/issue-title";
import { getLatestIssue } from "@/lib/issues";
import { pageMetadata } from "@/lib/page-metadata";
import { socialMetadata } from "@/lib/seo";

const THIS_WEEKEND_PATH = "/this-weekend";
const FALLBACK_TITLE = "Things to Do with Kids in the South Bay This Weekend";
const FALLBACK_DESCRIPTION =
  "The latest weekend roundup of things to do with kids in Torrance and the South Bay, from the free weekly email.";

export function generateMetadata(): Metadata {
  const latest = getLatestIssue();
  if (!latest) {
    return pageMetadata({
      title: FALLBACK_TITLE,
      description: FALLBACK_DESCRIPTION,
      path: THIS_WEEKEND_PATH,
      absoluteTitle: true,
    });
  }
  const title = issueDocumentTitle(latest);
  const description = issueMetaDescription(latest);
  return {
    ...pageMetadata({
      title,
      description,
      path: THIS_WEEKEND_PATH,
      absoluteTitle: true,
    }),
    ...socialMetadata({
      title,
      description,
      path: THIS_WEEKEND_PATH,
      type: "article",
    }),
  };
}

export default function ThisWeekendPage() {
  const latest = getLatestIssue();

  if (!latest) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
        <p className="text-sm font-medium tracking-wide text-clay">This weekend</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">
          The first email goes out before the weekend
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          When the first issue is published, this page will always show the
          latest weekend roundup.
        </p>
      </main>
    );
  }

  return (
    <IssueArticle
      issue={latest}
      formLocation="this_weekend"
      eyebrow={`This weekend · ${latest.dateLabel}`}
      footer={
        <p className="mt-10 text-sm leading-relaxed text-ink-soft">
          This page always shows the latest weekend issue. The dated copy stays
          in the archive at{" "}
          <Link href={latest.href} className="text-clay hover:text-clay-deep">
            {latest.href}
          </Link>
          .
        </p>
      }
    />
  );
}

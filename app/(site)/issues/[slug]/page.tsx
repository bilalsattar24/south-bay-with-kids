import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IssueArticle } from "@/components/IssueArticle";
import { issueDocumentTitle } from "@/lib/issue-title";
import { getIssue, getIssues } from "@/lib/issues";
import { pageMetadata } from "@/lib/page-metadata";

type IssuePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getIssues().map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: IssuePageProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) return { title: "Issue" };
  return pageMetadata({
    // Absolute: the layout template's " · South Bay with Kids" would exceed 65 characters.
    title: issueDocumentTitle(issue),
    description: issue.intro,
    path: issue.href,
    absoluteTitle: true,
  });
}

export default async function IssuePage({ params }: IssuePageProps) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) notFound();

  return <IssueArticle issue={issue} />;
}

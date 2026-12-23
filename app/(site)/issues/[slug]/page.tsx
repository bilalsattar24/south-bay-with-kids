import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/directory/JsonLd";
import { IssueArticle } from "@/components/IssueArticle";
import { issueMetaDescription } from "@/lib/issue-description";
import { issueDocumentTitle } from "@/lib/issue-title";
import { getIssue, getIssues } from "@/lib/issues";
import { issueJsonLd } from "@/lib/schema";
import { socialMetadata } from "@/lib/seo";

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
  const title = issueDocumentTitle(issue);
  const description = issueMetaDescription(issue);
  return {
    // Absolute: the layout template's " · South Bay with Kids" would exceed 65 characters.
    title: { absolute: title },
    description,
    alternates: { canonical: issue.href },
    ...socialMetadata({
      title,
      description,
      path: issue.href,
      type: "article",
    }),
  };
}

export default async function IssuePage({ params }: IssuePageProps) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) notFound();

  return (
    <>
      <JsonLd data={issueJsonLd(issue)} />
      <IssueArticle issue={issue} />
    </>
  );
}

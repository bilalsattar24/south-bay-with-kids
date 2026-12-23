import { getIssue } from "@/lib/issues";
import { issueDocumentTitle } from "@/lib/issue-title";
import { ogImageResponse, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-image";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} weekend issue`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

type IssueOgProps = {
  params: Promise<{ slug: string }>;
};

export default async function IssueOpenGraphImage({ params }: IssueOgProps) {
  const { slug } = await params;
  const issue = getIssue(slug);
  const title = issue ? issueDocumentTitle(issue) : SITE_NAME;
  const footer = issue?.dateLabel ?? "Torrance and the South Bay, Los Angeles";

  return ogImageResponse({ title, footer });
}

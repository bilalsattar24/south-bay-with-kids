import type { Metadata } from "next";
import { IssuePreview } from "@/components/IssuePreview";
import { SignupForm } from "@/components/SignupForm";
import { WhatYouGet } from "@/components/WhatYouGet";
import { NewsletterFinePrint } from "@/components/NewsletterFinePrint";
import {
  absoluteUrl,
  SIGNUP_LABEL,
  SITE_NAME,
  WEEKLY_EMAIL_BEATS,
  WEEKLY_EMAIL_DESCRIPTION,
  WEEKLY_EMAIL_SUB,
} from "@/lib/site";

const title = "A free weekly email for kids near Torrance";
const description = WEEKLY_EMAIL_DESCRIPTION;
const signupLabel = SIGNUP_LABEL;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/subscribe" },
  openGraph: {
    title: `${title} · ${SITE_NAME}`,
    description,
    url: absoluteUrl("/subscribe"),
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · ${SITE_NAME}`,
    description,
  },
};

export default function SubscribePage() {
  return (
    <>
      <header className="border-b border-line/80">
        <div className="mx-auto max-w-2xl px-5 py-3 sm:px-6">
          <p className="font-display text-lg tracking-tight text-ink">South Bay with Kids</p>
        </div>
      </header>
      <main>
        <section className="mx-auto max-w-2xl px-5 pb-8 pt-5 sm:px-6 sm:pt-8">
          <h1 className="font-display text-[1.75rem] leading-[1.15] tracking-tight text-ink sm:text-4xl">
            What&apos;s happening for kids near Torrance and the South Bay
          </h1>
          <p className="mt-2 text-base leading-snug text-ink-soft sm:text-lg">
            {WEEKLY_EMAIL_SUB}
          </p>
          <div className="mt-4">
            <SignupForm formLocation="subscribe" fallbackLabel={signupLabel} />
          </div>
          <NewsletterFinePrint />
        </section>

        <WhatYouGet intro={WEEKLY_EMAIL_BEATS} />
        <IssuePreview />

        <section className="border-t border-line/80">
          <div className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-14">
            <h2 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
              {signupLabel}
            </h2>
            <div className="mt-4">
              <SignupForm formLocation="subscribe" fallbackLabel={signupLabel} />
            </div>
            <NewsletterFinePrint />
          </div>
        </section>
      </main>
    </>
  );
}

import type { Metadata } from "next";
import { socialMetadata } from "@/lib/seo";
import { WEEKLY_EMAIL_DESCRIPTION, WEEKLY_EMAIL_FINE_PRINT } from "@/lib/site";

const ABOUT_TITLE = "About";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: WEEKLY_EMAIL_DESCRIPTION,
  alternates: { canonical: "/about" },
  ...socialMetadata({
    title: `${ABOUT_TITLE} · South Bay with Kids`,
    description: WEEKLY_EMAIL_DESCRIPTION,
    path: "/about",
  }),
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-medium tracking-wide text-clay">About</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">
        Written from here
      </h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
        <p>
          South Bay with Kids is a free weekly email for parents in Torrance and
          the nearby South Bay. It is what&apos;s happening for kids nearby, in
          your inbox before the weekend, plus the occasional outing that is worth
          about an hour in the car.
        </p>
        <p>
          {WEEKLY_EMAIL_FINE_PRINT} This site is the front porch: a place to read
          past issues and sign up when you are ready.
        </p>
      </div>
    </main>
  );
}

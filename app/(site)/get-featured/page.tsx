import { FeaturedInquiryForm } from "@/components/FeaturedInquiryForm";
import { CATEGORIES } from "@/lib/directory/categories";
import { getDirectory } from "@/lib/directory/load";
import { pageMetadata } from "@/lib/directory/seo";
import {
  FEATURED_MONTHLY_DOLLARS,
  FEATURED_SPOTS_PER_CATEGORY,
  FEATURED_YEARLY_DOLLARS,
  featuredAvailabilitySentence,
  featuredInbox,
  openFeaturedSpots,
} from "@/lib/featured-inquiry";

export const metadata = pageMetadata({
  title: "Get featured",
  description: `A featured spot in the South Bay with Kids directory. $${FEATURED_MONTHLY_DOLLARS} a month or $${FEATURED_YEARLY_DOLLARS} a year, two businesses per category. No payment on this page.`,
  path: "/get-featured",
});

const benefits = [
  "One of the two top spots on its category page. Free listings stay in alphabetical order underneath.",
  "A place in the featured strip on the directory page, when that strip is showing.",
  "A badge that reads Featured in South Bay with Kids.",
  "Up to six photos, a longer description, and a deal or offer. Those show on the listing only while it is featured.",
];

export default function GetFeaturedPage() {
  const directory = getDirectory();
  const availability = featuredAvailabilitySentence(
    openFeaturedSpots(directory.categories, directory.listings),
  );
  const inbox = featuredInbox();

  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-medium tracking-wide text-clay">For local businesses</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink sm:text-5xl">
        Get featured
      </h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
        <p>
          A featured spot sits at the top of one directory category. The people who
          read South Bay with Kids are parents in Torrance and the South Bay. They
          get a free weekly email before the weekend, and they use this directory
          when they are looking for a class, a party, or a Saturday plan.
        </p>
        <p>We do not publish a subscriber count.</p>
      </div>

      <h2 className="mt-12 font-display text-3xl tracking-tight text-ink">
        What a featured listing gets
      </h2>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-ink-soft">
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>

      <h2 className="mt-12 font-display text-3xl tracking-tight text-ink">Price</h2>
      <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">
        <p>
          ${FEATURED_MONTHLY_DOLLARS} a month, or ${FEATURED_YEARLY_DOLLARS} for the
          year, for one category. A category holds {FEATURED_SPOTS_PER_CATEGORY}{" "}
          featured businesses. A basic listing stays free.
        </p>
        <p>{availability}</p>
        <p>
          This page does not take payment. Send a note and we will reply by email
          about whether the spot is open.
        </p>
      </div>

      <section className="mt-12 rounded-2xl border border-line bg-white/60 px-5 py-6" aria-labelledby="ask-about-a-spot">
        <h2 id="ask-about-a-spot" className="font-display text-3xl tracking-tight text-ink">
          Ask about a spot
        </h2>
        <p className="mt-2 leading-relaxed text-ink-soft">
          Tell us the business and the category. Sending opens an email to {inbox}.
          Nothing is charged here.
        </p>
        <FeaturedInquiryForm categories={CATEGORIES.map((category) => category.name)} inbox={inbox} />
      </section>
    </main>
  );
}

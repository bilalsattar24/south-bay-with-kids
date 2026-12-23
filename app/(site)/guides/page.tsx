import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterSignup } from "@/components/directory/NewsletterSignup";
import { GUIDES, guidesIndexMetadata } from "@/lib/guides";
import { pageMetadata } from "@/lib/page-metadata";

const index = guidesIndexMetadata();

export const metadata: Metadata = pageMetadata(index);

export default function GuidesIndexPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-medium tracking-wide text-clay">Guides</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">
        Evergreen guides for South Bay parents
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        These pages stay up after a weekend issue rolls into the archive. Every
        venue comes from the directory or from a past issue.
      </p>

      <ul className="mt-10 space-y-4">
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={guide.path}
              className="block rounded-2xl border border-line bg-white/70 px-5 py-5 hover:border-clay/40"
            >
              <h2 className="font-display text-2xl tracking-tight text-ink">
                {guide.heading}
              </h2>
              <p className="mt-2 leading-relaxed text-ink-soft">
                {guide.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <NewsletterSignup formLocation="guides_index" />
      </div>
    </main>
  );
}

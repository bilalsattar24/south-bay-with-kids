import Link from "next/link";
import { SITE_LINKS } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-line/80">
      <div className="mx-auto flex max-w-2xl flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-ink sm:text-xl"
        >
          South Bay with Kids
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center gap-0.5 sm:gap-1">
            {SITE_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-2 text-sm text-ink-soft hover:text-ink sm:px-3"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

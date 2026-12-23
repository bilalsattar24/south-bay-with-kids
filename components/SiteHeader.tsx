import Link from "next/link";
import { SITE_LINKS } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-line/80">
      <div className="mx-auto flex max-w-2xl flex-col gap-1 px-5 py-3 sm:px-6 sm:py-4 lg:max-w-4xl lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <Link
          href="/"
          className="shrink-0 font-display text-lg tracking-tight text-ink sm:text-xl"
        >
          South Bay with Kids
        </Link>
        <nav aria-label="Primary">
          <ul className="grid grid-cols-3 sm:flex sm:flex-nowrap sm:items-center sm:gap-x-1 lg:gap-x-1">
            {SITE_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 w-full items-center whitespace-nowrap px-2 text-sm text-ink-soft hover:text-ink sm:w-auto lg:px-2.5"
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

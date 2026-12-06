import { getLatestIssue } from "@/lib/issues";

const PREVIEW_PICKS = 4;

export function IssuePreview() {
  const latest = getLatestIssue();
  if (!latest) return null;

  const picks = latest.picks.slice(0, PREVIEW_PICKS);

  return (
    <section className="mx-auto max-w-2xl px-5 py-12 sm:px-6 sm:py-14">
      <h2 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
        Latest letter
      </h2>
      <p className="mt-2 text-sm text-ink-soft">{latest.dateLabel}</p>
      <p className="mt-2 font-display text-xl leading-snug text-ink">{latest.title}</p>
      {picks.length > 0 ? (
        <ul className="mt-4 space-y-2 text-ink-soft">
          {picks.map((pick) => (
            <li key={`${pick.section}-${pick.url}`}>{pick.name}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

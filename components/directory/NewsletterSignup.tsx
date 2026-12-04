import { SignupForm } from "@/components/SignupForm";
import type { FormLocation } from "@/lib/analytics";

export function NewsletterSignup({
  formLocation,
  heading = "The Wednesday letter",
}: {
  formLocation: FormLocation;
  heading?: string;
}) {
  return (
    <section
      aria-label="Email signup"
      className="rounded-2xl border border-line bg-white/60 px-5 py-6"
    >
      <h2 className="font-display text-2xl tracking-tight text-ink">{heading}</h2>
      <p className="mt-2 leading-relaxed text-ink-soft">
        Free finds for parents in the South Bay. Same signup as the homepage.
      </p>
      <div className="mt-4">
        <SignupForm formLocation={formLocation} />
      </div>
    </section>
  );
}

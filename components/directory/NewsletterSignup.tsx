import { NewsletterFinePrint } from "@/components/NewsletterFinePrint";
import { SignupForm } from "@/components/SignupForm";
import type { FormLocation } from "@/lib/analytics";
import { SIGNUP_LABEL, WEEKLY_EMAIL_SUB } from "@/lib/site";

export function NewsletterSignup({
  formLocation,
  heading = SIGNUP_LABEL,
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
      <p className="mt-2 leading-relaxed text-ink-soft">{WEEKLY_EMAIL_SUB}</p>
      <div className="mt-4">
        <SignupForm formLocation={formLocation} fallbackLabel={SIGNUP_LABEL} />
      </div>
      <NewsletterFinePrint />
    </section>
  );
}

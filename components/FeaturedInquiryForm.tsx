"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  INQUIRY_LIMITS,
  inquiryBody,
  inquiryMailto,
  validateInquiry,
  type FeaturedInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryInput,
} from "@/lib/featured-inquiry";

const EMPTY: InquiryInput = {
  businessName: "",
  contactName: "",
  email: "",
  website: "",
  category: "",
  message: "",
};

const FIELD_ORDER: InquiryField[] = [
  "businessName",
  "contactName",
  "email",
  "website",
  "category",
  "message",
];

const inputClass = (invalid: boolean) =>
  `mt-2 w-full rounded-xl border bg-white/80 px-4 text-base text-ink placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-clay/40 ${
    invalid ? "border-clay" : "border-line"
  }`;

export function FeaturedInquiryForm({
  categories,
  inbox,
}: {
  categories: readonly string[];
  inbox: string;
}) {
  const formId = useId();
  const readyRef = useRef<HTMLHeadingElement>(null);
  const [values, setValues] = useState<InquiryInput>(EMPTY);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [ready, setReady] = useState<FeaturedInquiry | null>(null);

  useEffect(() => {
    if (!ready) return;
    readyRef.current?.focus();
  }, [ready]);

  function fieldId(field: InquiryField) {
    return `${formId}-${field}`;
  }

  function update(field: InquiryField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateInquiry(values, categories);
    if (!result.ok) {
      setErrors(result.errors);
      const first = FIELD_ORDER.find((field) => result.errors[field]);
      if (first) document.getElementById(fieldId(first))?.focus();
      return;
    }
    setErrors({});
    setReady(result.value);
    window.location.href = inquiryMailto(result.value, inbox);
  }

  if (ready) {
    const body = inquiryBody(ready);
    return (
      <div className="mt-6">
        <h3
          ref={readyRef}
          tabIndex={-1}
          className="font-display text-2xl tracking-tight text-ink outline-none"
        >
          Your note is ready to send
        </h3>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Your email app should open, addressed to{" "}
          <a href={`mailto:${inbox}`} className="text-clay underline decoration-clay/40 underline-offset-4">
            {inbox}
          </a>
          . If it does not, copy the note below and send it yourself. We reply by email. This is not a
          payment, and the note is not saved on this site.
        </p>
        <p className="mt-4">
          <a
            href={inquiryMailto(ready, inbox)}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-clay px-5 text-base font-medium text-white hover:bg-clay-deep focus:outline-none focus:ring-2 focus:ring-clay/40 focus:ring-offset-2 focus:ring-offset-paper"
          >
            Open the email again
          </a>
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-line bg-white/80 p-4 text-sm leading-relaxed text-ink">
          {body}
        </pre>
        <button
          type="button"
          className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-clay hover:text-clay-deep"
          onClick={() => setReady(null)}
        >
          Edit the note
        </button>
      </div>
    );
  }

  const errorId = (field: InquiryField) => `${fieldId(field)}-error`;

  return (
    <form
      className="mt-6 space-y-4"
      action={`mailto:${inbox}`}
      method="post"
      encType="text/plain"
      onSubmit={onSubmit}
      noValidate
    >
      <p className="text-sm text-ink-soft">Fields with a star are required.</p>
      {Object.keys(errors).length > 0 ? (
        <p role="alert" className="text-sm text-clay-deep">
          Check the highlighted fields and try again.
        </p>
      ) : null}

      <Field
        id={fieldId("businessName")}
        label="Business name"
        required
        error={errors.businessName}
        errorId={errorId("businessName")}
      >
        <input
          id={fieldId("businessName")}
          name="businessName"
          autoComplete="organization"
          maxLength={INQUIRY_LIMITS.businessName}
          value={values.businessName}
          onChange={(event) => update("businessName", event.target.value)}
          className={`${inputClass(Boolean(errors.businessName))} h-12`}
          aria-invalid={Boolean(errors.businessName)}
          aria-describedby={errors.businessName ? errorId("businessName") : undefined}
        />
      </Field>

      <Field
        id={fieldId("contactName")}
        label="Your name"
        required
        error={errors.contactName}
        errorId={errorId("contactName")}
      >
        <input
          id={fieldId("contactName")}
          name="contactName"
          autoComplete="name"
          maxLength={INQUIRY_LIMITS.contactName}
          value={values.contactName}
          onChange={(event) => update("contactName", event.target.value)}
          className={`${inputClass(Boolean(errors.contactName))} h-12`}
          aria-invalid={Boolean(errors.contactName)}
          aria-describedby={errors.contactName ? errorId("contactName") : undefined}
        />
      </Field>

      <Field
        id={fieldId("email")}
        label="Email"
        required
        error={errors.email}
        errorId={errorId("email")}
      >
        <input
          id={fieldId("email")}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={INQUIRY_LIMITS.email}
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          className={`${inputClass(Boolean(errors.email))} h-12`}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? errorId("email") : undefined}
        />
      </Field>

      <Field
        id={fieldId("website")}
        label="Website"
        error={errors.website}
        errorId={errorId("website")}
      >
        <input
          id={fieldId("website")}
          name="website"
          type="text"
          autoComplete="url"
          inputMode="url"
          placeholder="example.com"
          maxLength={INQUIRY_LIMITS.website}
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
          className={`${inputClass(Boolean(errors.website))} h-12`}
          aria-invalid={Boolean(errors.website)}
          aria-describedby={errors.website ? errorId("website") : undefined}
        />
      </Field>

      <Field
        id={fieldId("category")}
        label="Category"
        required
        error={errors.category}
        errorId={errorId("category")}
      >
        <select
          id={fieldId("category")}
          name="category"
          value={values.category}
          onChange={(event) => update("category", event.target.value)}
          className={`${inputClass(Boolean(errors.category))} h-12`}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? errorId("category") : undefined}
        >
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={fieldId("message")}
        label="Message"
        required
        error={errors.message}
        errorId={errorId("message")}
      >
        <textarea
          id={fieldId("message")}
          name="message"
          rows={5}
          maxLength={INQUIRY_LIMITS.message}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={`${inputClass(Boolean(errors.message))} py-3`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId("message") : undefined}
        />
      </Field>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-xl bg-clay px-5 text-base font-medium text-white hover:bg-clay-deep focus:outline-none focus:ring-2 focus:ring-clay/40 focus:ring-offset-2 focus:ring-offset-paper"
      >
        Email this note
      </button>
      <p className="text-sm text-ink-soft">
        Opens an email to {inbox}. If no email app opens, the note stays on this page so you can copy
        it.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required = false,
  error,
  errorId,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="text-clay">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </>
        ) : (
          <span className="font-normal text-ink-soft"> optional</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={errorId} className="mt-1 text-sm text-clay-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

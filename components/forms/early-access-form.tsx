"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { FieldErrors } from "@/lib/validation";

const inputClass =
  "w-full rounded-lg border border-hairline bg-white px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-copper focus:outline-none aria-invalid:border-copper";

export function EarlyAccessForm() {
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setErrors({});
    setFormError(null);

    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const response = await fetch("/api/submit/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          setErrors(result.errors as FieldErrors);
        } else {
          setFormError(
            result.message ??
              "Something went wrong. Please try again in a moment.",
          );
        }
        setSubmitting(false);
        return;
      }

      setSuccess(true);
    } catch {
      setFormError(
        "We couldn't reach the server. Please check your connection and try again.",
      );
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div role="status" className="flex items-center gap-3 py-4">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-ink2" aria-hidden="true" />
        <p className="font-display text-base font-semibold text-ink">
          You&rsquo;re on the BRIX early access list. We&rsquo;ll keep you
          updated as we make progress.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Honeypot — hidden from humans, filled by bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ea-name" className="sr-only">
            Name
          </label>
          <input
            id="ea-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "ea-name-error" : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="ea-name-error" role="alert" className="mt-1.5 text-xs text-copper-dark">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ea-email" className="sr-only">
            Work email
          </label>
          <input
            id="ea-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Work email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "ea-email-error" : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id="ea-email-error" role="alert" className="mt-1.5 text-xs text-copper-dark">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="ea-company" className="sr-only">
            Company name
          </label>
          <input
            id="ea-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className={inputClass}
          />
        </div>
      </div>

      {formError && (
        <p role="alert" className="mt-4 rounded-lg bg-copper/10 px-4 py-3 text-sm text-copper-dark">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? "Joining…" : "Join the Early Access List"}
      </button>
    </form>
  );
}

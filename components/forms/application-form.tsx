"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { FieldErrors } from "@/lib/validation";

const inputClass =
  "w-full rounded-lg border border-hairline bg-white px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-copper focus:outline-none aria-invalid:border-copper";

const labelClass = "block text-sm font-medium text-ink";

const errorClass = "mt-1.5 text-xs text-copper-dark";

const radios = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "maybe", label: "Maybe" },
];

export function ApplicationForm() {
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
      const response = await fetch("/api/submit/application", {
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
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink2/10">
          <CheckCircle2 className="h-7 w-7 text-copper-dark" />
        </span>
        <p className="font-display text-xl font-semibold text-ink">
          Thanks for your interest in BRIX! We&rsquo;ve received your application
          and will be in touch.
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="app-name" className={labelClass}>
            Full name <span className="text-copper">*</span>
          </label>
          <input
            id="app-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "app-name-error" : undefined}
            className={`${inputClass} mt-1.5`}
          />
          {errors.fullName && (
            <p id="app-name-error" role="alert" className={errorClass}>
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="app-email" className={labelClass}>
            Work email <span className="text-copper">*</span>
          </label>
          <input
            id="app-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "app-email-error" : undefined}
            className={`${inputClass} mt-1.5`}
          />
          {errors.email && (
            <p id="app-email-error" role="alert" className={errorClass}>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="app-company" className={labelClass}>
            Company name <span className="text-copper">*</span>
          </label>
          <input
            id="app-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            className={`${inputClass} mt-1.5`}
          />
          {errors.company && (
            <p role="alert" className={errorClass}>
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="app-country" className={labelClass}>
            Country <span className="text-copper">*</span>
          </label>
          <input
            id="app-country"
            name="country"
            type="text"
            required
            autoComplete="country-name"
            aria-invalid={Boolean(errors.country)}
            className={`${inputClass} mt-1.5`}
          />
          {errors.country && (
            <p role="alert" className={errorClass}>
              {errors.country}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="app-role" className={labelClass}>
            Job role <span className="text-copper">*</span>
          </label>
          <select
            id="app-role"
            name="jobRole"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.jobRole)}
            className={`${inputClass} mt-1.5`}
          >
            <option value="" disabled>
              Select your role
            </option>
            <option>Site Engineer</option>
            <option>Project Manager</option>
            <option>Operations / Director</option>
            <option>Business Owner</option>
            <option>Other</option>
          </select>
          {errors.jobRole && (
            <p role="alert" className={errorClass}>
              {errors.jobRole}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="app-size" className={labelClass}>
            Company size
          </label>
          <select id="app-size" name="companySize" defaultValue="" className={`${inputClass} mt-1.5`}>
            <option value="">Select company size</option>
            <option>1–10</option>
            <option>11–50</option>
            <option>51–200</option>
            <option>201–500</option>
            <option>500+</option>
          </select>
        </div>

        <div>
          <label htmlFor="app-projects" className={labelClass}>
            Number of active construction projects
          </label>
          <select
            id="app-projects"
            name="activeProjects"
            defaultValue=""
            className={`${inputClass} mt-1.5`}
          >
            <option value="">Select number of projects</option>
            <option>1</option>
            <option>2–5</option>
            <option>6–15</option>
            <option>16+</option>
          </select>
        </div>

        <div>
          <label htmlFor="app-tools" className={labelClass}>
            Current software or project management tools
          </label>
          <input
            id="app-tools"
            name="currentTools"
            type="text"
            placeholder="e.g. Excel, WhatsApp, Procore, paper — or none"
            className={`${inputClass} mt-1.5`}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="app-reporting" className={labelClass}>
            How does your team currently handle daily site reporting?
          </label>
          <select
            id="app-reporting"
            name="reportingProcess"
            defaultValue=""
            className={`${inputClass} mt-1.5`}
          >
            <option value="">Select an option</option>
            <option>Paper forms or spreadsheets</option>
            <option>Existing construction management software</option>
            <option>Chat apps (WhatsApp, SMS) with photos and notes</option>
            <option>Email and document templates</option>
            <option>Ad hoc / varies by project</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="app-challenge" className={labelClass}>
            What is your biggest challenge with your current project management
            process? <span className="text-copper">*</span>
          </label>
          <textarea
            id="app-challenge"
            name="challenge"
            required
            rows={3}
            aria-invalid={Boolean(errors.challenge)}
            className={`${inputClass} mt-1.5 resize-y`}
          />
          {errors.challenge && (
            <p role="alert" className={errorClass}>
              {errors.challenge}
            </p>
          )}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={labelClass}>
            Would you be comfortable reviewing early designs and prototypes?
          </legend>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {radios.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-body"
              >
                <input
                  type="radio"
                  name="reviewPrototypes"
                  value={option.value}
                  className="h-4 w-4 accent-copper"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="sm:col-span-2">
          <legend className={labelClass}>
            Would you be willing to participate in occasional feedback
            discussions?
          </legend>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {radios.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-body"
              >
                <input
                  type="radio"
                  name="feedbackDiscussions"
                  value={option.value}
                  className="h-4 w-4 accent-copper"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="app-comments" className={labelClass}>
            Anything else you&rsquo;d like to share?{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="app-comments"
            name="comments"
            rows={2}
            className={`${inputClass} mt-1.5 resize-y`}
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
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-copper px-6 py-3.5 font-display text-sm font-semibold text-white shadow-soft transition-colors hover:bg-copper-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? "Submitting…" : "Apply to Become a Founding Design Partner"}
      </button>
    </form>
  );
}

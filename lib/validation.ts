/**
 * Shared validation for form submissions.
 * Used by both the client forms (instant feedback) and the API routes
 * (server-side source of truth). Client-side validation alone is never trusted.
 */

export type FieldErrors = Record<string, string>;

export interface ApplicationData {
  fullName: string;
  email: string;
  company: string;
  country: string;
  jobRole: string;
  companySize: string;
  activeProjects: string;
  currentTools: string;
  reportingProcess: string;
  challenge: string;
  reviewPrototypes: string;
  feedbackDiscussions: string;
  comments: string;
}

export interface EarlyAccessData {
  name: string;
  email: string;
  company: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(value: unknown, max = 2000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validateEmail(email: string): string | undefined {
  if (!email) return "Please enter your work email.";
  if (!EMAIL_RE.test(email)) return "Please enter a valid email address.";
  return undefined;
}

function collect(
  raw: Record<string, unknown>,
  fields: [key: string, required: boolean, max?: number][],
  errors: FieldErrors,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, required, max = 2000] of fields) {
    const value = str(raw[key], max);
    if (required && !value) {
      errors[key] = "This field is required.";
    }
    out[key] = value;
  }
  return out;
}

export function validateApplication(
  raw: unknown,
): { ok: true; data: ApplicationData } | { ok: false; errors: FieldErrors } {
  const body = (raw ?? {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const fields = collect(
    body,
    [
      ["fullName", true, 120],
      ["email", true, 200],
      ["company", true, 160],
      ["country", true, 80],
      ["jobRole", true, 80],
      ["companySize", false, 40],
      ["activeProjects", false, 40],
      ["currentTools", false, 300],
      ["reportingProcess", false, 300],
      ["challenge", false, 2000],
      ["reviewPrototypes", false, 20],
      ["feedbackDiscussions", false, 20],
      ["comments", false, 2000],
    ],
    errors,
  );

  const emailError = validateEmail(fields.email);
  if (emailError) errors.email = emailError;

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: fields as unknown as ApplicationData,
  };
}

export function validateEarlyAccess(
  raw: unknown,
): { ok: true; data: EarlyAccessData } | { ok: false; errors: FieldErrors } {
  const body = (raw ?? {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const fields = collect(
    body,
    [
      ["name", true, 120],
      ["email", true, 200],
      ["company", false, 160],
    ],
    errors,
  );

  const emailError = validateEmail(fields.email);
  if (emailError) errors.email = emailError;

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return { ok: true, data: fields as unknown as EarlyAccessData };
}

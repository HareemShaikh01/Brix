import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Submission storage — INTEGRATION POINT
 *
 * Submissions are appended as JSON lines to `data/submissions.jsonl`.
 * To connect a real backend (Postgres, Airtable, HubSpot, a CRM webhook, …),
 * replace the body of `saveSubmission` with your write of choice — the rest
 * of the app only depends on this function throwing on failure.
 *
 * A submission is only reported as successful to the visitor after this
 * function resolves, so success messages never lie about saved data.
 */
export type SubmissionKind = "application" | "early-access";

export async function saveSubmission(
  kind: SubmissionKind,
  payload: object,
): Promise<void> {
  const dataDir = path.join(process.cwd(), "data");
  await fs.mkdir(dataDir, { recursive: true });

  const record = JSON.stringify({
    kind,
    receivedAt: new Date().toISOString(),
    ...payload,
  });

  await fs.appendFile(
    path.join(dataDir, "submissions.jsonl"),
    record + "\n",
    "utf8",
  );
}

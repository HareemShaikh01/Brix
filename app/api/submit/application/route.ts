import { NextResponse } from "next/server";
import { validateApplication } from "@/lib/validation";
import { saveSubmission } from "@/lib/submissions";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  // Hidden field filled in by bots — accept and silently drop, before
  // spending any effort on validation.
  if (
    typeof (body as { honeypot?: unknown }).honeypot === "string" &&
    (body as { honeypot?: string }).honeypot
  ) {
    return NextResponse.json({ ok: true });
  }

  const result = validateApplication(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  try {
    await saveSubmission("application", result.data);
  } catch (error) {
    console.error("Failed to save application submission:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't save your application right now. Please try again in a moment.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}

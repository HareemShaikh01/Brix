import { NextResponse } from "next/server";
import { validateEarlyAccess } from "@/lib/validation";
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

  const result = validateEarlyAccess(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  try {
    await saveSubmission("early-access", result.data);
  } catch (error) {
    console.error("Failed to save early access submission:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We couldn't add you to the list right now. Please try again in a moment.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}

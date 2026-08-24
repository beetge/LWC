import { NextResponse } from "next/server";
import { liveCallRsvpSchema } from "@/lib/validation";

export const dynamic = "force-static";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = liveCallRsvpSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid RSVP payload" }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    stored: false,
    message: "RSVP validated. Connect Supabase and SMTP to persist RSVP and email confirmation.",
    data: parsed.data
  });
}

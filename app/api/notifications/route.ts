import { NextResponse } from "next/server";
import { notificationReadSchema } from "@/lib/validation";

export const dynamic = "force-static";

export async function PATCH(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = notificationReadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid notification payload" }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    stored: false,
    message: "Notification read state validated. Connect Supabase to persist changes.",
    data: parsed.data
  });
}

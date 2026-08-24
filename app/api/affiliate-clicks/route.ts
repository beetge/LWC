import { NextResponse } from "next/server";
import { affiliateClickSchema } from "@/lib/validation";

export const dynamic = "force-static";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = affiliateClickSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid affiliate click payload" }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    stored: false,
    message: "Affiliate click validated. Connect Supabase service role to persist events.",
    data: parsed.data
  });
}

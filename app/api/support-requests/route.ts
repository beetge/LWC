import { NextResponse } from "next/server";
import { z } from "zod";
import { sendSupportEmail } from "@/lib/server/smtp";

export const dynamic = "force-static";

const supportRequestSchema = z.object({
  topic: z.enum(["Broker verification", "TradeHub access", "Training", "Referral programme", "Copy trading", "Terminal support"]),
  message: z.string().trim().min(10).max(5000),
  email: z.string().email().max(254),
  name: z.string().trim().max(120).optional()
});

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = supportRequestSchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and a message of at least 10 characters." }, { status: 400 });

  try {
    await sendSupportEmail(parsed.data);
    return NextResponse.json({ ok: true, message: "Your support request has been sent." });
  } catch (error) {
    console.error("Unable to send support email", error);
    return NextResponse.json({ error: "Support email is unavailable. Please try again later." }, { status: 503 });
  }
}

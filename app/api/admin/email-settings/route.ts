import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminRequest } from "@/lib/server/admin-auth";
import { encryptSmtpPassword, getStoredSmtpSettings, verifySmtpConnection } from "@/lib/server/smtp";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-static";

const emailSettingsSchema = z.object({
  host: z.string().trim().min(1).max(255),
  port: z.coerce.number().int().min(1).max(65535),
  secure: z.boolean(),
  username: z.string().trim().min(1).max(255),
  password: z.string().max(1000).optional(),
  fromEmail: z.string().trim().email().max(254),
  toEmail: z.string().trim().email().max(254)
});

function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });

  const settings = await getStoredSmtpSettings();
  return NextResponse.json({
    configured: Boolean(settings),
    host: settings?.host ?? "",
    port: settings?.port ?? 587,
    secure: settings?.secure ?? false,
    username: settings?.user ?? "",
    fromEmail: settings?.from ?? "",
    toEmail: settings?.to ?? "",
    hasPassword: Boolean(settings)
  });
}

export async function POST(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });

  const parsed = emailSettingsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check the SMTP settings and try again." }, { status: 400 });

  const supabase = getServiceClient();
  if (!supabase) return NextResponse.json({ error: "Supabase service credentials are not configured." }, { status: 503 });

  try {
    const existing = await getStoredSmtpSettings();
    const password = parsed.data.password || (existing ? existing.password_ciphertext : "");
    if (!password) return NextResponse.json({ error: "An SMTP password is required for the first save." }, { status: 400 });

    const { error } = await supabase.from("email_settings").upsert({
      id: "support",
      host: parsed.data.host,
      port: parsed.data.port,
      secure: parsed.data.secure,
      username: parsed.data.username,
      password_ciphertext: parsed.data.password ? encryptSmtpPassword(parsed.data.password) : password,
      from_email: parsed.data.fromEmail,
      to_email: parsed.data.toEmail,
      updated_at: new Date().toISOString()
    });
    if (error) throw error;

    return NextResponse.json({ ok: true, message: "SMTP settings were saved securely." });
  } catch (error) {
    console.error("Unable to save SMTP settings", error);
    return NextResponse.json({ error: "SMTP settings could not be saved." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Administrator access is required." }, { status: 403 });

  try {
    await verifySmtpConnection();
    return NextResponse.json({ ok: true, message: "SMTP connection verified." });
  } catch (error) {
    console.error("SMTP verification failed", error);
    return NextResponse.json({ error: "SMTP connection failed. Recheck the server, port, security mode, and credentials." }, { status: 400 });
  }
}

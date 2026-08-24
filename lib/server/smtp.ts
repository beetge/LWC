import "server-only";

import { createCipheriv, createDecipheriv, randomBytes } from "crypto";
import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";

export type SmtpSettings = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  from: string;
  to: string;
};

type StoredSmtpSettings = Omit<SmtpSettings, "password"> & {
  password_ciphertext: string;
};

function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function getEncryptionKey() {
  const encodedKey = process.env.SMTP_CONFIG_ENCRYPTION_KEY;
  if (!encodedKey) throw new Error("SMTP_CONFIG_ENCRYPTION_KEY is not configured.");

  const key = Buffer.from(encodedKey, "base64");
  if (key.length !== 32) throw new Error("SMTP_CONFIG_ENCRYPTION_KEY must be a base64-encoded 32-byte key.");
  return key;
}

export function encryptSmtpPassword(password: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(password, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64");
}

function decryptSmtpPassword(ciphertext: string) {
  const packed = Buffer.from(ciphertext, "base64");
  const iv = packed.subarray(0, 12);
  const tag = packed.subarray(12, 28);
  const encrypted = packed.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", getEncryptionKey(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}

function getEnvironmentSettings(): SmtpSettings | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM;
  const to = process.env.SMTP_TO ?? process.env.ADMIN_EMAIL;
  const port = Number(process.env.SMTP_PORT ?? 587);

  if (!host || !user || !password || !from || !to || !Number.isInteger(port)) return null;
  return { host, port, secure: process.env.SMTP_SECURE === "true" || port === 465, user, password, from, to };
}

export async function getStoredSmtpSettings(): Promise<StoredSmtpSettings | null> {
  const supabase = getServiceClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("email_settings")
    .select("host,port,secure,username,from_email,to_email,password_ciphertext")
    .eq("id", "support")
    .maybeSingle();

  if (error || !data) return null;
  return {
    host: data.host,
    port: data.port,
    secure: data.secure,
    user: data.username,
    from: data.from_email,
    to: data.to_email,
    password_ciphertext: data.password_ciphertext
  };
}

export async function getSmtpSettings(): Promise<SmtpSettings | null> {
  const stored = await getStoredSmtpSettings();
  if (stored) {
    return { ...stored, password: decryptSmtpPassword(stored.password_ciphertext) };
  }
  return getEnvironmentSettings();
}

export async function sendSupportEmail(input: {
  topic: string;
  message: string;
  email: string;
  name?: string;
}) {
  const settings = await getSmtpSettings();
  if (!settings) throw new Error("Support email is not configured.");

  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    auth: { user: settings.user, pass: settings.password }
  });

  const safeName = input.name?.trim() || "Not provided";
  await transporter.sendMail({
    from: settings.from,
    to: settings.to,
    replyTo: input.email,
    subject: `[LWC Support] ${input.topic}`,
    text: `Topic: ${input.topic}\nName: ${safeName}\nEmail: ${input.email}\n\n${input.message}`
  });
}

export async function verifySmtpConnection() {
  const settings = await getSmtpSettings();
  if (!settings) throw new Error("Support email is not configured.");

  const transporter = nodemailer.createTransport({
    host: settings.host,
    port: settings.port,
    secure: settings.secure,
    auth: { user: settings.user, pass: settings.password }
  });
  await transporter.verify();
}

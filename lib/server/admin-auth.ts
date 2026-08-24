import "server-only";

import { timingSafeEqual } from "crypto";
import { createClient } from "@supabase/supabase-js";

const ADMIN_ROLES = new Set(["super_admin", "admin", "dalton_admin"]);

export async function isAdminRequest(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");

  const setupToken = request.headers.get("x-admin-setup-token");
  const expectedSetupToken = process.env.ADMIN_SETUP_TOKEN;
  if (setupToken && expectedSetupToken) {
    const supplied = Buffer.from(setupToken);
    const expected = Buffer.from(expectedSetupToken);
    if (supplied.length === expected.length && timingSafeEqual(supplied, expected)) return true;
  }

  if (!url || !anonKey || !serviceKey || !token) return false;

  const authClient = createClient(url, anonKey, { auth: { persistSession: false } });
  const { data: userData, error: userError } = await authClient.auth.getUser(token);
  if (userError || !userData.user) return false;

  const adminClient = createClient(url, serviceKey, { auth: { persistSession: false } });
  const { data: profile, error: profileError } = await adminClient
    .from("profiles")
    .select("role")
    .eq("user_id", userData.user.id)
    .maybeSingle();

  return !profileError && Boolean(profile && ADMIN_ROLES.has(profile.role));
}

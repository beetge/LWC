"use client";

import { FormEvent, useEffect, useState } from "react";
import { Save } from "lucide-react";
import { getSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase";

type Settings = {
  host: string;
  port: number;
  secure: boolean;
  username: string;
  password: string;
  fromEmail: string;
  toEmail: string;
  hasPassword: boolean;
};

const emptySettings: Settings = { host: "", port: 587, secure: false, username: "", password: "", fromEmail: "", toEmail: "", hasPassword: false };

export function SmtpSettings({ onSaved }: { onSaved: () => void }) {
  const [settings, setSettings] = useState<Settings>(emptySettings);
  const [status, setStatus] = useState("Loading secure email settings.");
  const [saving, setSaving] = useState(false);
  const [adminAccessKey, setAdminAccessKey] = useState("");
  const [activeAdminAccessKey, setActiveAdminAccessKey] = useState("");

  async function requestHeaders(includeJson = false) {
    const headers: Record<string, string> = includeJson ? { "Content-Type": "application/json" } : {};
    if (hasSupabaseConfig()) {
      const { data } = await getSupabaseBrowserClient().auth.getSession();
      if (data.session?.access_token) headers.Authorization = `Bearer ${data.session.access_token}`;
    }
    if (activeAdminAccessKey) headers["x-admin-setup-token"] = activeAdminAccessKey;
    return headers;
  }

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/admin/email-settings", { headers: await requestHeaders() });
        const result = (await response.json()) as Partial<Settings> & { error?: string; configured?: boolean };
        if (!response.ok) throw new Error(result.error ?? "Unable to load email settings.");
        setSettings((current) => ({ ...current, ...result, password: "" }));
        setStatus(result.configured ? "SMTP is configured. Leave the password blank to keep it unchanged." : "Enter your SMTP provider details to enable support email.");
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Unable to load email settings.");
      }
    }
    void load();
  }, [activeAdminAccessKey]);

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await fetch("/api/admin/email-settings", {
        method: "POST",
        headers: await requestHeaders(true),
        body: JSON.stringify(settings)
      });
      const result = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "SMTP settings could not be saved.");
      update("password", "");
      update("hasPassword", true);
      setStatus(result.message ?? "SMTP settings saved.");
      onSaved();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "SMTP settings could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function testConnection() {
    setSaving(true);
    try {
      const response = await fetch("/api/admin/email-settings", { method: "PUT", headers: await requestHeaders() });
      const result = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "SMTP connection failed.");
      setStatus(result.message ?? "SMTP connection verified.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "SMTP connection failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="panel dash-card admin-link-settings" onSubmit={save}>
      <div className="section-heading compact-heading">
        <div>
          <h2>Support email delivery</h2>
          <p>{status}</p>
        </div>
      </div>
      <div className="dashboard-grid">
        <div className="field span-4"><label htmlFor="admin-access-key">Admin access key</label><input id="admin-access-key" type="password" value={adminAccessKey} onChange={(event) => setAdminAccessKey(event.target.value)} placeholder="Only needed while this demo has no Supabase login" /><button className="btn btn-secondary" type="button" onClick={() => setActiveAdminAccessKey(adminAccessKey)}>Unlock settings</button></div>
        <div className="field span-4"><label htmlFor="smtp-host">SMTP server</label><input id="smtp-host" value={settings.host} onChange={(event) => update("host", event.target.value)} placeholder="smtp.example.com" required /></div>
        <div className="field span-2"><label htmlFor="smtp-port">Port</label><input id="smtp-port" type="number" min="1" max="65535" value={settings.port} onChange={(event) => update("port", Number(event.target.value))} required /></div>
        <div className="field span-2"><label htmlFor="smtp-security">Security</label><select id="smtp-security" value={settings.secure ? "ssl" : "starttls"} onChange={(event) => update("secure", event.target.value === "ssl")}><option value="starttls">STARTTLS (587)</option><option value="ssl">SSL/TLS (465)</option></select></div>
        <div className="field span-4"><label htmlFor="smtp-user">Username</label><input id="smtp-user" value={settings.username} onChange={(event) => update("username", event.target.value)} required /></div>
        <div className="field span-4"><label htmlFor="smtp-password">Password or app password</label><input id="smtp-password" type="password" value={settings.password} onChange={(event) => update("password", event.target.value)} placeholder={settings.hasPassword ? "Saved securely — leave blank to keep" : "Required"} required={!settings.hasPassword} /></div>
        <div className="field span-4"><label htmlFor="smtp-from">From email address</label><input id="smtp-from" type="email" value={settings.fromEmail} onChange={(event) => update("fromEmail", event.target.value)} required /></div>
        <div className="field span-4"><label htmlFor="smtp-to">Support inbox</label><input id="smtp-to" type="email" value={settings.toEmail} onChange={(event) => update("toEmail", event.target.value)} required /></div>
      </div>
      <p className="muted">The password is encrypted before storage and is never displayed again. In production, use a Supabase account with an admin role. For the current demo, set a strong <code>ADMIN_SETUP_TOKEN</code> on the server and enter it above.</p>
      <div className="button-row">
        <button className="btn btn-primary" type="submit" disabled={saving}><Save size={16} aria-hidden />{saving ? "Saving" : "Save SMTP settings"}</button>
        <button className="btn btn-secondary" type="button" onClick={() => void testConnection()} disabled={saving}>Test connection</button>
      </div>
    </form>
  );
}

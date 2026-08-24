"use client";

import { FormEvent, useMemo, useState } from "react";
import { BellRing, CalendarDays, ChevronRight, Download, Eye, EyeOff, KeyRound, LineChart, LockKeyhole, Mail, Save, ShieldCheck, Smartphone, UserRound } from "lucide-react";

type Preferences = { product: boolean; liveCalls: boolean; marketRecap: boolean; marketing: boolean };

const preferenceRows = [
  { key: "product" as const, title: "Platform updates", description: "Important updates about LWC Terminal and your membership.", icon: BellRing },
  { key: "liveCalls" as const, title: "Live call reminders", description: "A reminder before your scheduled live sessions.", icon: CalendarDays },
  { key: "marketRecap" as const, title: "Weekly market recap", description: "A concise summary of key market moves and insights.", icon: LineChart },
  { key: "marketing" as const, title: "News and offers", description: "Occasional LWC news, educational content, and member offers.", icon: Mail }
];

export function MemberSettings() {
  const [firstName, setFirstName] = useState("Dalton");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("member@lwc.com");
  const [phone, setPhone] = useState("");
  const [tradeHubUsername, setTradeHubUsername] = useState("");
  const [tradeHubPassword, setTradeHubPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>({ product: true, liveCalls: true, marketRecap: true, marketing: false });
  const initials = useMemo(() => `${firstName.charAt(0)}${lastName.charAt(0)}`.trim().toUpperCase() || "L", [firstName, lastName]);
  const displayName = [firstName, lastName].filter(Boolean).join(" ") || "LWC member";

  function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TradeHub credentials stay in component state until a secure terminal integration exists.
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  }

  return <main className="dashboard-content">
    <div className="dashboard-title settings-title"><div><h1>Settings</h1><p>Manage your account details, email preferences, and terminal setup.</p></div></div>
    <form className="member-settings-layout" onSubmit={saveSettings}>
      <div className="member-settings-column">
        <section className="panel member-profile-card" aria-label="Member profile"><div className="member-avatar" aria-hidden>{initials}</div><div className="member-profile-copy"><h2>{displayName}</h2><p>{email || "Add an email address"}</p><span><ShieldCheck size={15} aria-hidden /> LWC member</span></div></section>
        <section className="panel settings-card">
          <div className="settings-card-heading"><div className="settings-heading-icon"><UserRound size={19} aria-hidden /></div><div><h2>Account details</h2><p>Keep your contact information current so we can reach you when needed.</p></div></div>
          <div className="settings-form-grid">
            <label className="field"><span>First name</span><input value={firstName} onChange={(event) => setFirstName(event.target.value)} autoComplete="given-name" /></label>
            <label className="field"><span>Last name</span><input value={lastName} onChange={(event) => setLastName(event.target.value)} autoComplete="family-name" placeholder="Add your last name" /></label>
            <label className="field settings-field-wide"><span>Email address</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" /></label>
            <label className="field settings-field-wide"><span>Phone number <em>Optional</em></span><input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" placeholder="Add a phone number" /></label>
          </div>
        </section>
        <section className="panel settings-card">
          <div className="settings-card-heading"><div className="settings-heading-icon"><LockKeyhole size={19} aria-hidden /></div><div><h2>Security</h2><p>Keep access to your LWC account protected.</p></div></div>
          <div className="security-action-list">
            <button className="security-action" type="button"><span className="security-action-icon"><KeyRound size={19} aria-hidden /></span><span><strong>Change password</strong><small>Update your LWC account password.</small></span><ChevronRight size={19} aria-hidden /></button>
            <button className="security-action" type="button"><span className="security-action-icon"><Smartphone size={19} aria-hidden /></span><span><strong>Two-factor authentication</strong><small>Add an extra layer of security when it becomes available.</small></span><span className="security-status">Coming soon</span><ChevronRight size={19} aria-hidden /></button>
          </div>
          <button className="btn settings-export" type="button"><Download size={16} aria-hidden /> Export account data</button>
        </section>
      </div>
      <div className="member-settings-column">
        <section className="panel settings-card tradehub-settings-card">
          <div className="settings-card-heading"><div className="settings-heading-icon"><LockKeyhole size={19} aria-hidden /></div><div><div className="settings-heading-with-status"><h2>TradeHub connection</h2><span className="coming-soon-label">Coming soon</span></div><p>Set up your TradeHub details now for a future LWC Terminal connection.</p></div></div>
          <div className="tradehub-connection-fields">
            <label className="field"><span>TradeHub username</span><input value={tradeHubUsername} onChange={(event) => setTradeHubUsername(event.target.value)} autoComplete="username" placeholder="Enter your TradeHub username" /></label>
            <label className="field"><span>TradeHub password</span><span className="password-input-wrap"><input type={showPassword ? "text" : "password"} value={tradeHubPassword} onChange={(event) => setTradeHubPassword(event.target.value)} autoComplete="current-password" placeholder="Enter your TradeHub password" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide TradeHub password" : "Show TradeHub password"}>{showPassword ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}</button></span></label>
          </div>
          <div className="credential-notice"><LockKeyhole size={19} aria-hidden /><p><strong>Connection preview only.</strong> These credentials are not saved yet. Secure TradeHub account linking will be enabled with the terminal integration.</p></div>
        </section>
        <section className="panel settings-card">
          <div className="settings-card-heading"><div className="settings-heading-icon"><Mail size={19} aria-hidden /></div><div><h2>Email preferences</h2><p>Choose the LWC emails that are useful to you.</p></div></div>
          <div className="preference-list">{preferenceRows.map(({ key, title, description, icon: Icon }) => <label className="preference-row" key={key}><span className="preference-icon"><Icon size={19} aria-hidden /></span><span className="preference-copy"><strong>{title}</strong><small>{description}</small></span><input type="checkbox" checked={preferences[key]} onChange={(event) => setPreferences((current) => ({ ...current, [key]: event.target.checked }))} /><span className="toggle-control" aria-hidden /></label>)}</div>
        </section>
      </div>
      <div className="settings-save-bar"><p>{saved ? "Changes updated for this preview. Profile storage will be connected next." : "Changes stay in this preview until member profile storage is connected."}</p><button className="btn btn-primary" type="submit"><Save size={17} aria-hidden /> {saved ? "Updated" : "Save changes"}</button></div>
    </form>
  </main>;
}

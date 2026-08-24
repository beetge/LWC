"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

type SupportRequestFormProps = {
  topics: readonly string[];
  defaultTopic: string;
  includeName?: boolean;
};

export function SupportRequestForm({ topics, defaultTopic, includeName = true }: SupportRequestFormProps) {
  const [topic, setTopic] = useState(defaultTopic);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/support-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, name: name || undefined, email, message })
      });
      const result = (await response.json().catch(() => ({}))) as { message?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Your request could not be sent.");
      setMessage("");
      setStatus(result.message ?? "Your support request has been sent.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Your request could not be sent.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="panel dash-card span-7" onSubmit={submitRequest}>
      <h2>Support request</h2>
      {includeName && (
        <div className="field">
          <label htmlFor="support-name">Name</label>
          <input id="support-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
        </div>
      )}
      <div className="field">
        <label htmlFor="support-email">Email address</label>
        <input id="support-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
      </div>
      <div className="field">
        <label htmlFor="support-topic">Topic</label>
        <select id="support-topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
          {topics.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="support-message">Message</label>
        <textarea id="support-message" rows={5} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="How can LWC help?" minLength={10} required />
      </div>
      {status && <p className="muted" role="status">{status}</p>}
      <button className="btn btn-primary" type="submit" disabled={sending}>
        <Send size={16} aria-hidden />
        {sending ? "Sending" : "Send request"}
      </button>
    </form>
  );
}

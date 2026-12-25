"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "@/components/Icons";

type Status = "idle" | "loading" | "success" | "error";
const failed = "Your message could not be sent. Please email me directly instead.";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.error || failed);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setError(failed);
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label><span>Full Name</span><input name="name" type="text" maxLength={100} placeholder="Your name" autoComplete="name" required /></label>
        <label><span>Email Address</span><input name="email" type="email" maxLength={254} placeholder="your.email@example.com" autoComplete="email" required /></label>
      </div>
      <label><span>Subject</span><input name="subject" type="text" maxLength={200} placeholder="What is this about?" required /></label>
      <label><span>Message</span><textarea name="message" placeholder="Tell me about the project, role, or idea." rows={6} maxLength={5000} required /></label>
      <button className="button form-submit" type="submit" disabled={status === "loading"}>
        {status === "idle" && "Send message"}
        {status === "loading" && "Sending"}
        {status === "success" && "Message sent"}
        {status === "error" && "Send message"}
        <ArrowUpRight />
      </button>
      <p className={`form-status ${status}`} role="status" aria-live="polite">
        {status === "success" && "Message sent. Thank you, I will reply by email."}
        {status === "error" && error}
      </p>
    </form>
  );
}

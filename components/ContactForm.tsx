"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "@/components/Icons";

type Status = "idle" | "loading" | "success" | "error";
const failed = "Your message could not be sent. Please email me directly instead.";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("loading");
    try {
      const data = new FormData(form);
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // These IDs are public by design. The private key must never be used here.
        body: JSON.stringify({
          service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
          user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
          template_params: { from_name: data.get("name"), from_email: data.get("email"), subject: data.get("subject"), message: data.get("message") },
        }),
        signal: AbortSignal.timeout(15_000),
      });
      if (!response.ok) throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Contact form:", error);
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
        {status === "error" && failed}
      </p>
    </form>
  );
}

"use client";

import type { Dictionary } from "@/app/i18n/dictionaries";
import { ArrowUpRight, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

const email = "putrapurnawa@gmail.com";

export default function ContactSection({ copy }: { copy: Dictionary["contact"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== "true")) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="shell section contact" data-scroll-motion aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">{copy.heading}</h2>
        <p>{copy.description}</p>
        <a className="contact-email" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" />{email}</a>
        <a className="contact-phone" href="tel:+6285738302554">+62 857-3830-2554</a>
        <a className="contact-phone" href="https://gitlab.com/dwiputrapurnawa">GitLab <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
      <form className="contact-form" onSubmit={handleSubmit} aria-busy={status === "sending"}>
        <label>{copy.name} <input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>{copy.email} <input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label>{copy.message} <textarea name="message" rows={4} required maxLength={3000} /></label>
        <button type="submit" className="button button-primary" disabled={status === "sending"}>
          {status === "sending" ? copy.sending : copy.send} <ArrowUpRight size={17} aria-hidden="true" />
        </button>
        <p className="form-status" role="status">
          {status === "success" && copy.success}
          {status === "error" && copy.error}
        </p>
      </form>
    </section>
  );
}

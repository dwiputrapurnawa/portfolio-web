"use client";

import type { Dictionary } from "@/app/i18n/dictionaries";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import styles from "./ContactSuccessDialog.module.css";

const email = "putrapurnawa@gmail.com";

export default function ContactSection({ copy }: { copy: Dictionary["contact"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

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
      setStatus("idle");
      dialogRef.current?.showModal();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <section id="contact" className="shell section contact" data-scroll-motion aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">{copy.heading}</h2>
          <p>{copy.description}</p>
          <a className="contact-email" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" />{email}</a>
          <a className="contact-phone" href="tel:+6285738302554">+62 857-3830-2554</a>
          <a className="contact-phone" href="https://gitlab.com/dwiputrapurnawa">GitLab <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} aria-busy={status === "sending"}>
          <input type="hidden" name="_template" value="box" />
          <input type="hidden" name="_subject" value="dwi.dev | Pesan baru dari portofolio" />
          <label>{copy.name} <input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>{copy.email} <input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
          <label>{copy.message} <textarea name="message" rows={4} required maxLength={3000} /></label>
          <button ref={submitRef} type="submit" className="button button-primary" disabled={status === "sending"}>
            {status === "sending" ? copy.sending : copy.send} <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <div
            className={status === "error" ? "form-status" : "sr-only"}
            role="status"
            aria-atomic="true"
          >
            {status === "error" && copy.error}
          </div>
        </form>
      </section>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="contact-success-title"
        onClose={() => submitRef.current?.focus()}
      >
        <div className={styles.content}>
          <span className={styles.badge} aria-hidden="true"><Check size={32} /></span>
          <h2 id="contact-success-title">{copy.success}</h2>
          <form method="dialog">
            <button className={`button button-primary ${styles.close}`} autoFocus>{copy.close}</button>
          </form>
        </div>
      </dialog>
    </>
  );
}

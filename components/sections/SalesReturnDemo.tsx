"use client";

import { CheckCircle2, ChevronDown, CircleAlert, LoaderCircle, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/app/i18n/dictionaries";
import SalesReturnChallenge from "./SalesReturnChallenge";
import styles from "./SalesReturnDemo.module.css";

const messages = {
  id: {
    label: "Demo interaktif",
    title: "Retur penjualan",
    sync: "Sinkronisasi",
    challenge: "Cari bug",
    disclaimer: "Data fiktif. Simulasi ini tidak mengirim transaksi ke Akunta.",
    item: "2 × Kopi bubuk",
    adjustment: "Potongan faktur",
    details: "Rincian jurnal",
    debit: "Debit · Retur penjualan",
    credit: "Kredit · Piutang usaha",
    history: "Riwayat sinkronisasi",
    attempt: "Percobaan",
    failed: "Sinkronisasi gagal",
    sending: "Menyinkronkan…",
    synced: "Tersinkron",
    reason: "Akunta tidak merespons tepat waktu.",
    posted: "Jurnal diterbitkan",
    retry: "Coba lagi",
    reset: "Ulangi demo",
  },
  en: {
    label: "Interactive demo",
    title: "Sales return",
    sync: "Sync demo",
    challenge: "Find the bug",
    disclaimer: "Fictional data. Nothing is sent to Akunta.",
    item: "2 × Ground coffee",
    adjustment: "Invoice reduction",
    details: "Journal details",
    debit: "Debit · Sales returns",
    credit: "Credit · Receivables",
    history: "Sync history",
    attempt: "Attempt",
    failed: "Sync failed",
    sending: "Syncing…",
    synced: "Synced",
    reason: "Akunta did not respond in time.",
    posted: "Journal posted",
    retry: "Retry sync",
    reset: "Reset demo",
  },
};

const challengeHash = "#find-the-bug";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function setDemoMode(challenge: boolean) {
  const hash = challenge ? challengeHash : "#demo";
  if (window.location.hash === hash) return;

  window.history.replaceState(window.history.state, "", hash);
  window.dispatchEvent(new Event("hashchange"));
}

export default function SalesReturnDemo({ locale }: { locale: Locale }) {
  const copy = messages[locale];
  const challenge = useSyncExternalStore(subscribeToHash, () => window.location.hash === challengeHash, () => false);
  const challengePanel = useRef<HTMLDivElement>(null);
  const amount = locale === "id" ? "Rp150.000" : "IDR 150,000";

  useEffect(() => {
    const panel = challengePanel.current;
    if (!challenge || !panel) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      panel.classList.add(styles.challengeVisible);
      observer.disconnect();
    });
    observer.observe(panel);

    return () => {
      observer.disconnect();
      panel.classList.remove(styles.challengeVisible);
    };
  }, [challenge]);

  return (
    <section className={styles.demo} id="demo" aria-labelledby="demo-title">
      <p className="eyebrow">{copy.label}</p>
      <div id="find-the-bug" tabIndex={-1}>
        <h2 id="demo-title">{copy.title}</h2>
      </div>
      <p className={styles.note}>{copy.disclaimer}</p>
      <div className={styles.modes} role="group" aria-labelledby="demo-title">
        <button type="button" aria-pressed={!challenge} onClick={() => setDemoMode(false)}>{copy.sync}</button>
        <button type="button" aria-pressed={challenge} onClick={() => setDemoMode(true)}>{copy.challenge}</button>
      </div>
      <div hidden={challenge}>
        <SyncDemo copy={copy} amount={amount} />
      </div>
      <div ref={challengePanel} hidden={!challenge}>
        <SalesReturnChallenge locale={locale} amount={amount} />
      </div>
    </section>
  );
}

function SyncDemo({ copy, amount }: { copy: typeof messages.id; amount: string }) {
  const [status, setStatus] = useState<"failed" | "sending" | "synced">("failed");
  const [expanded, setExpanded] = useState(false);
  const StatusIcon = { failed: CircleAlert, sending: LoaderCircle, synced: CheckCircle2 }[status];

  useEffect(() => {
    if (status !== "sending") return;
    const timer = window.setTimeout(() => setStatus("synced"), 1200);
    return () => window.clearTimeout(timer);
  }, [status]);

  function handleAction() {
    if (status === "synced") {
      setExpanded(false);
      setStatus("failed");
    } else if (status === "failed") {
      setStatus("sending");
    }
  }

  return (
    <div className={styles.workspace}>
      <div className={styles.bar}>
        <code>RT-DEMO-001</code>
        <span className={styles.status} data-status={status} role="status" aria-atomic="true">
          <StatusIcon size={15} aria-hidden="true" /> {copy[status]}
        </span>
      </div>
      <div className={styles.columns}>
        <div>
          <h3>{copy.item}</h3>
          <p className={styles.row}><span>{copy.adjustment}</span><code>{amount}</code></p>
          <button
            type="button"
            className={styles.disclosure}
            aria-expanded={expanded}
            aria-controls="return-journal"
            onClick={() => setExpanded(!expanded)}
          >
            {copy.details} <ChevronDown size={18} aria-hidden="true" />
          </button>
          <dl id="return-journal" hidden={!expanded}>
            {[copy.debit, copy.credit].map((label) => (
              <div key={label} className={styles.row}>
                <dt>{label}</dt><dd><code>{amount}</code></dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.history}>
          <h3>{copy.history}</h3>
          <ol>
            {status !== "failed" && (
              <li>
                <span>{copy.attempt} 02</span>
                {status === "sending" ? copy.sending : <>{copy.posted} · <code>JRN-DEMO-001</code></>}
              </li>
            )}
            <li data-status="failed">
              <span>{copy.attempt} 01</span>
              {copy.reason}
            </li>
          </ol>
          <button type="button" className="button button-primary" disabled={status === "sending"} onClick={handleAction}>
            <RotateCcw size={16} aria-hidden="true" />
            {status === "synced" ? copy.reset : status === "sending" ? copy.sending : copy.retry}
          </button>
        </div>
      </div>
    </div>
  );
}

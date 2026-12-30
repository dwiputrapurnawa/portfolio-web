import { CheckCircle2, Lightbulb, RotateCcw } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/app/i18n/dictionaries";
import styles from "./SalesReturnDemo.module.css";

const entries = [
  { id: "JRN-001", time: "09:12", reference: "RT-DEMO-002" },
  { id: "JRN-002", time: "09:13", reference: "RT-DEMO-003" },
  { id: "JRN-003", time: "09:14", reference: "RT-DEMO-002" },
] as const;

const messages = {
  id: {
    count: "3 jurnal",
    question: "Jurnal mana yang perlu ditandai?",
    prompt: "Satu retur senilai Rp150.000 mengurangi piutang sebesar Rp300.000. Pilih jurnal tambahan yang menyebabkan selisih pada RT-DEMO-002.",
    check: "Periksa jawaban",
    reset: "Ulangi tantangan",
    hint: "Coba lagi",
    first: "JRN-001 adalah pencatatan pertama. Cari jurnal dengan nomor retur yang sama dan waktu yang lebih akhir.",
    other: "JRN-002 mencatat retur RT-DEMO-003. Bandingkan nomor retur pada dua jurnal lainnya.",
    correct: "Benar, jurnal tercatat dua kali.",
    explanation: "JRN-001 sudah mencatat retur ini. JRN-003 mengurangi piutang sekali lagi. Untuk mencegahnya, periksa ID jurnal yang sudah tersimpan sebelum menerbitkan jurnal saat sinkronisasi diulang.",
  },
  en: {
    count: "3 entries",
    question: "Which entry should you flag?",
    prompt: "One return of IDR 150,000 reduced receivables by IDR 300,000. Select the extra entry for RT-DEMO-002.",
    check: "Check answer",
    reset: "Reset challenge",
    hint: "Try again",
    first: "JRN-001 is the original entry. Look for a later entry with the same return ID.",
    other: "JRN-002 belongs to RT-DEMO-003. Compare the return IDs on the other two entries.",
    correct: "Correct, the return was posted twice.",
    explanation: "JRN-001 already recorded this return. JRN-003 reduced receivables again. To prevent this, check for an existing journal ID before posting a new entry on retry.",
  },
};

type EntryId = (typeof entries)[number]["id"];

export default function SalesReturnChallenge({ locale, amount }: { locale: Locale; amount: string }) {
  const copy = messages[locale];
  const [selected, setSelected] = useState<EntryId | null>(null);
  const [checked, setChecked] = useState(false);
  const solved = checked && selected === "JRN-003";

  function checkOrReset() {
    if (solved) {
      setSelected(null);
      setChecked(false);
    } else if (selected) {
      setChecked(true);
    }
  }

  return (
    <div className={styles.workspace}>
      <div className={styles.bar}>
        <code>RT-DEMO-002</code>
        <code className={styles.count}>{copy.count}</code>
      </div>
      <div className={styles.challenge}>
        <fieldset aria-describedby="bug-prompt" disabled={solved}>
          <legend>{copy.question}</legend>
          <p id="bug-prompt" className={styles.prompt}>{copy.prompt}</p>
          {entries.map(({ id, time, reference }) => (
            <label key={id} className={styles.entry} data-result={checked && selected === id ? (solved ? "correct" : "wrong") : undefined}>
              <input
                type="radio"
                name="return-entry"
                value={id}
                checked={selected === id}
                onChange={() => {
                  setSelected(id);
                  setChecked(false);
                }}
              />
              <span className={styles.entryInfo}>
                <code>{id}</code>
                <time>{time}</time>
                <code>{reference}</code>
              </span>
              <code>{amount}</code>
            </label>
          ))}
        </fieldset>
        <div role="status" aria-atomic="true">
          {checked && (
            <div className={styles.feedback} data-result={solved ? "correct" : "wrong"}>
              <h4>
                {solved ? <CheckCircle2 size={17} aria-hidden="true" /> : <Lightbulb size={17} aria-hidden="true" />}
                {solved ? copy.correct : copy.hint}
              </h4>
              <p>{solved ? copy.explanation : selected === "JRN-001" ? copy.first : copy.other}</p>
            </div>
          )}
        </div>
        <button type="button" className="button button-primary" disabled={!selected || (checked && !solved)} onClick={checkOrReset}>
          {solved && <RotateCcw size={16} aria-hidden="true" />}
          {solved ? copy.reset : copy.check}
        </button>
      </div>
    </div>
  );
}

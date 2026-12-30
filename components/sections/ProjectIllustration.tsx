import type { Dictionary, Locale } from "@/app/i18n/dictionaries";
import styles from "./ProjectIllustration.module.css";

type IllustrationCopy = Dictionary["projects"]["illustration"];
type IllustrationProps = {
  kind: "returns" | "invoice" | "report";
  copy: IllustrationCopy;
  locale: Locale;
};

function ReturnReceipt({ copy, amount }: { copy: IllustrationCopy; amount: string }) {
  return (
    <>
      <g className={styles.receipt} fill="#342312">
        <rect x="10" y="19" width="118" height="110" rx="5" fill="#f4e4c7" />
        <text x="21" y="43" fill="#704425">{copy.receipt.toUpperCase()}</text>
        <text x="21" y="68" fontSize="17">RT-002</text>
        <path d="M20 77H118" stroke="#b6a488" />
        <text x="20" y="101" fontSize="13">{amount}</text>
        <path d="M15 129H126" stroke="var(--panel)" strokeWidth="8" strokeDasharray="0.1 9.9" strokeLinecap="round" />
      </g>
      <path d="M128 75H153M174 46H153V103H174" stroke="var(--gold)" fill="none" />
      {["JRN-001", "JRN-003"].map((journal, index) => (
        <g key={journal} transform={`translate(176 ${21 + index * 57})`}>
          <circle cx="-3" cy="25" r="3" fill="var(--gold)" />
          <rect width="116" height="50" rx="7" fill="var(--sheet)" stroke={index ? "var(--gold)" : "var(--rule)"} />
          <text x="10" y="18" fill={index ? "var(--gold)" : "var(--muted)"}>{journal}</text>
          <text x="10" y="37" fontSize="12">{amount}</text>
        </g>
      ))}
    </>
  );
}

function Invoice({ copy, money }: { copy: IllustrationCopy; money: (amount: number) => string }) {
  const total = 1_000_000;
  const deposit = 300_000;
  const paidWidth = (deposit / total) * 234;
  return (
    <g transform="translate(19 15)">
      <rect width="262" height="120" rx="9" fill="var(--sheet)" stroke="var(--rule)" />
      <text x="14" y="23" fill="var(--coral)">{copy.invoice.toUpperCase()}</text>
      <text x="248" y="23" textAnchor="end" fill="var(--muted)">INV-018</text>
      <text x="14" y="51" fontSize="20">{money(total)}</text>
      <rect x="14" y="64" width={paidWidth - 2} height="7" rx="3" fill="var(--coral)" className={styles.deposit} />
      <rect x={14 + paidWidth + 1} y="64" width={233 - paidWidth} height="7" rx="3" fill="var(--rule)" />
      <text x="14" y="91" fill="var(--muted)">{copy.deposit}</text>
      <text x="14" y="109" fontSize="12" fill="var(--coral)">{money(deposit)}</text>
      <text x="145" y="91" fill="var(--muted)">{copy.balance}</text>
      <text x="145" y="109" fontSize="12">{money(total - deposit)}</text>
    </g>
  );
}

function DailyReport({ copy }: { copy: IllustrationCopy }) {
  const counts = [5, 7, 4, 9, 6, 7, 10];
  return (
    <g transform="translate(13 13)">
      <rect width="274" height="124" rx="9" fill="var(--sheet)" stroke="var(--rule)" />
      <text x="13" y="23" fill="var(--teal)">{copy.report.toUpperCase()}</text>
      <text x="261" y="23" textAnchor="end">{copy.records}</text>
      <path d="M13 42H261M13 71H261M13 100H261" stroke="var(--rule)" />
      {counts.map((count, index) => (
        <g key={index} transform={`translate(${18 + 36 * index} 100)`}>
          <rect className={styles.bar} y={-count * 5.8} width="22" height={count * 5.8} rx="3"
            fill={index === counts.length - 1 ? "var(--teal)" : "var(--bar)"}
            style={{ transitionDelay: `${index * 25}ms` }} />
          <text x="11" y="15" textAnchor="middle" fill="var(--muted)">{copy.days[index]}</text>
        </g>
      ))}
    </g>
  );
}

export default function ProjectIllustration({ kind, copy, locale }: IllustrationProps) {
  const currency = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");
  const money = (amount: number) => (locale === "id" ? "Rp" : "IDR ") + currency.format(amount);

  return (
    <figure className={styles.illustration}>
      <svg viewBox="0 0 300 150" width="300" height="150" role="img" aria-label={copy[`${kind}Alt`]} fill="currentColor">
        {kind === "returns" && <ReturnReceipt copy={copy} amount={money(150_000)} />}
        {kind === "invoice" && <Invoice copy={copy} money={money} />}
        {kind === "report" && <DailyReport copy={copy} />}
      </svg>
    </figure>
  );
}

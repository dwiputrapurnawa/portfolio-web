"use client";

import { Download, X } from "lucide-react";
import { useId, useRef } from "react";
import type { Dictionary, Locale } from "@/app/i18n/dictionaries";
import styles from "./CvDownload.module.css";

const versions = [
  { locale: "id", label: "Bahasa Indonesia", url: "/cv/dwi-putra-cv-id.pdf" },
  { locale: "en", label: "English", url: "/cv/dwi-putra-cv-en.pdf" },
] as const;

export default function CvDownload({ locale, title, copy }: {
  locale: Locale;
  title: string;
  copy: Dictionary["cv"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  return (
    <>
      <button className="button button-secondary" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {title} <Download size={17} aria-hidden="true" />
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={id} aria-describedby={`${id}-description`}>
        <div className={styles.content}>
          <div className={styles.header}>
            <h2 id={id}>{title}</h2>
            <form method="dialog">
              <button className={styles.close} type="submit" aria-label={copy.close}>
                <X size={20} aria-hidden="true" />
              </button>
            </form>
          </div>
          <p id={`${id}-description`}>{copy.description}</p>
          <div className={styles.options}>
            {versions.map((version) => (
              <a
                className={styles.option}
                data-preferred={version.locale === locale}
                download
                href={version.url}
                hrefLang={version.locale}
                lang={version.locale}
                key={version.locale}
              >
                {version.label}
                <span className={styles.format}>PDF <Download size={16} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}

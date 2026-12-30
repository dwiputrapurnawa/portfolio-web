"use client";

import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import type { Dictionary, Locale } from "@/app/i18n/dictionaries";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export default function Navbar({ locale, copy }: { locale: Locale; copy: Dictionary["nav"] }) {
  const { resolvedTheme, setTheme } = useTheme();
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const isIndonesian = locale === "id";
  const targetLocale = isIndonesian ? "en" : "id";

  return (
    <header className="site-header">
      <nav className="shell nav-inner" aria-label={copy.label}>
        <a className="wordmark" href="#home" aria-label={copy.home}>dwi.dev</a>
        <div className="nav-links">
          <a href="#portfolio">{copy.projects}</a>
          <a href="#about">{copy.about}</a>
          <a href="#experience">{copy.experience}</a>
        </div>
        <div className="nav-actions">
          <a
            className="nav-contact language-switch"
            href={`${isIndonesian ? "/en" : "/"}${hash}`}
            hrefLang={targetLocale}
            lang={targetLocale}
            aria-label={isIndonesian ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
          >
            {targetLocale.toUpperCase()}
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={copy.theme}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Sun className="theme-sun" size={17} aria-hidden="true" />
            <Moon className="theme-moon" size={17} aria-hidden="true" />
          </button>
          <a className="nav-contact" href="#contact">{copy.contact} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </nav>
    </header>
  );
}

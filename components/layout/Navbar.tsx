"use client";

import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="site-header">
      <nav className="shell nav-inner" aria-label="Navigasi utama">
        <a className="wordmark" href="#home" aria-label="Dwi Putra, beranda">dwi.dev</a>
        <div className="nav-links">
          <a href="#portfolio">Proyek</a>
          <a href="#about">Tentang</a>
          <a href="#experience">Pengalaman</a>
        </div>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label="Ganti tema"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Sun className="theme-sun" size={17} aria-hidden="true" />
            <Moon className="theme-moon" size={17} aria-hidden="true" />
          </button>
          <a className="nav-contact" href="#contact">Kontak <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </nav>
    </header>
  );
}

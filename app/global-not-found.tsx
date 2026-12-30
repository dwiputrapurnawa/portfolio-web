import Link from "next/link";
import PortfolioDocument from "@/components/PortfolioDocument";

export default function GlobalNotFound() {
  return (
    <PortfolioDocument locale="id">
      <main className="shell section">
        <h1>404 · Halaman tidak ditemukan</h1>
        <Link className="button button-secondary" href="/">Kembali ke beranda</Link>
      </main>
    </PortfolioDocument>
  );
}

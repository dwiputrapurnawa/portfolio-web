import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { access } from "node:fs/promises";
import path from "node:path";
import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/sections/ContactSection";
import ScrollMotion from "@/components/sections/ScrollMotion";
import portrait from "@/public/images/my_photo.png";

const projects = [
  {
    title: "ERP Kopi Banyuatis",
    client: "Kopi Banyuatis",
    type: "Enterprise Resource Planning",
    image: "/images/kopi-banyuatis.png",
    logoStyle: "coffee",
    flowLabel: "Alur transaksi ERP",
    steps: ["Pembelian", "Stok", "Akuntansi"],
    description: "Sistem ERP yang menghubungkan pembelian, penjualan, persediaan, dan akuntansi. Pengembangan mencakup alur transaksi lintas modul, pergerakan stok, serta integrasi ke sistem akuntansi.",
    tags: ["Purchasing", "Inventory", "Accounting"],
  },
  {
    title: "ERP Ngiring Ngewedang",
    client: "Ngiring Ngewedang",
    type: "Enterprise Resource Planning",
    image: "/images/ngiring-ngewedang.png",
    logoStyle: "ngewedang",
    flowLabel: "Alur pembelian dan pencatatan",
    steps: ["Pesanan", "Faktur", "Jurnal"],
    description: "Pengembangan modul pembelian bahan dan produk ritel dengan integrasi akuntansi. Cakupannya meliputi uang muka, pembayaran faktur, retur pembelian, dan pemantauan status jurnal.",
    tags: ["Purchasing", "Retur Pembelian", "Accounting"],
  },
  {
    title: "Sistem Operasional Sarana Ternak",
    client: "Puri Pangan Sejati",
    type: "Sistem operasional",
    image: "/images/puri-pangan-sejati.png",
    logoStyle: "farm",
    flowLabel: "Alur otomatisasi",
    steps: ["Data", "Otomatisasi", "Laporan"],
    description: "Aplikasi untuk mendukung operasional sarana ternak dengan otomatisasi tugas administratif, pengolahan data, dan pelaporan harian.",
    tags: ["Otomatisasi", "Pelaporan"],
  },
];

const technologies = [
  { label: "PHP" },
  { label: "CodeIgniter", desktopOnly: true },
  { label: "React" },
  { label: "Next.js", desktopOnly: true },
  { label: "MySQL" },
];

const experience = [
  {
    role: "Web Developer",
    company: "PT Guna Teknologi Nusantara",
    period: "Feb 2024 – sekarang",
    description: "Mengembangkan sistem ERP, situs web, dan aplikasi operasional perusahaan.",
  },
  {
    role: "Quality Assurance Engineer (Magang)",
    company: "Dinas Komunikasi, Informatika dan Statistik Provinsi Bali",
    period: "Okt 2021 – Jan 2022",
    description: "Menguji aplikasi web dan mobile, mendokumentasikan bug, dan menyusun laporan pengujian.",
  },
];

const specialties = [
  { title: "Aplikasi bisnis", description: "ERP, sistem operasional, dan aplikasi web." },
  { title: "Frontend", description: "React, Next.js, TypeScript, dan Tailwind CSS." },
  { title: "Backend & integrasi", description: "PHP, Laravel, CodeIgniter, Node.js, dan MySQL." },
];

const certificates = [
  { title: "Sertifikat Kompetensi BNSP – Software Development", issuer: "BNSP" },
  { title: "Certificate Business Intelligence Associate", issuer: "Logical Operations" },
];

export default async function Home() {
  const hasCv = await access(path.join(process.cwd(), "public", "CV.pdf")).then(
    () => true,
    () => false,
  );

  return (
    <>
      <a className="skip-link" href="#main">Langsung ke konten</a>
      <Navbar />
      <main id="main">
        <ScrollMotion />
        <section id="home" className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Ida Bagus Dwi Putra Purnawa</p>
            <h1 id="hero-title"><span>Full Stack</span> Web Developer.</h1>
            <p className="hero-description">Saya mengembangkan ERP, aplikasi operasional, dan integrasi akuntansi untuk mendukung alur kerja bisnis.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#portfolio">Lihat proyek <ArrowDown size={17} aria-hidden="true" /></a>
              {hasCv ? (
                <a className="button button-secondary" href="/CV.pdf" download>Unduh CV <ArrowDown size={17} aria-hidden="true" /></a>
              ) : (
                <a className="button button-secondary" href="#experience">Pengalaman <ArrowUpRight size={17} aria-hidden="true" /></a>
              )}
            </div>
            <ul className="tags hero-stack" aria-label="Stack utama">
              {technologies.map(({ label, desktopOnly }) => (
                <li key={label} className={desktopOnly ? "desktop-tech" : undefined}>{label}</li>
              ))}
            </ul>
            <div className="hero-socials">
              <a href="https://github.com/dwiputrapurnawa">GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href="https://www.linkedin.com/in/ida-bagus-dwi-putra-purnawa-5a929b174/">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <Image src={portrait} alt="Ida Bagus Dwi Putra Purnawa" fill priority sizes="(max-width: 420px) calc(100vw - 60px), 346px" />
            </div>
            <figcaption>Berbasis di Bali, Indonesia</figcaption>
          </figure>
        </section>

        <section id="portfolio" className="shell section" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Proyek dan implementasi</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" data-scroll-motion key={project.title}>
                <div className="project-overview">
                  <div className="project-client">
                    <span className={`project-logo ${project.logoStyle}`}>
                      <Image src={project.image} alt="" width={31} height={31} />
                    </span>
                    <span>{project.client}</span>
                  </div>
                  <div className="project-flow" data-scroll-motion>
                    <p className="eyebrow">{project.flowLabel}</p>
                    <ol aria-label={project.flowLabel}>
                      {project.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                </div>
                <div className="project-copy">
                  <p className="eyebrow">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tags" aria-label="Lingkup proyek">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="shell section about" aria-labelledby="about-title">
          <div id="services">
            <h2 id="about-title">Tentang saya.</h2>
            <p>Saya developer berbasis di Bali. Fokus saya adalah merancang aplikasi yang sesuai dengan cara tim bekerja, mulai dari antarmuka hingga data dan integrasi.</p>
          </div>
          <div className="specialties" id="skills">
            {specialties.map(({ title, description }) => (
              <article key={title} data-scroll-motion>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="shell section split" aria-labelledby="experience-title">
          <h2 id="experience-title">Pengalaman.</h2>
          <div className="timeline">
            {experience.map(({ role, company, period, description }) => (
              <article key={role} data-scroll-motion>
                <p className="eyebrow">{period}</p>
                <h3>{role}</h3>
                <p className="company">{company}</p>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="certificates" className="shell section split" aria-labelledby="certificates-title">
          <h2 id="certificates-title">Sertifikasi.</h2>
          <div className="credentials">
            {certificates.map(({ title, issuer }) => (
              <article key={title} data-scroll-motion>
                <h3>{title}</h3>
                <p>{issuer} · 2022 · Kedaluwarsa</p>
              </article>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
      <footer className="shell footer">
        <p>© {new Date().getFullYear()} Ida Bagus Dwi Putra Purnawa</p>
        <a href="https://instagram.com/idabagusdwiputrapurnawa">Instagram <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="#home">Kembali ke atas <ArrowUp size={15} aria-hidden="true" /></a>
      </footer>
    </>
  );
}

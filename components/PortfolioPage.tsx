import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getDictionary, type Locale } from "@/app/i18n/dictionaries";
import { banyuatisCaseStudy, banyuatisPaths } from "@/app/i18n/banyuatis-case-study";
import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/sections/ContactSection";
import CvDownload from "@/components/sections/CvDownload";
import ScrollMotion from "@/components/sections/ScrollMotion";
import ProjectIllustration from "@/components/sections/ProjectIllustration";
import portraitSmall from "@/public/images/portrait-384.avif";
import portraitMedium from "@/public/images/portrait-700.avif";
import portraitLarge from "@/public/images/portrait-1080.avif";
import portraitFallback from "@/public/images/portrait-1080.webp";

const projectAssets = {
  banyuatis: { client: "Kopi Banyuatis", image: "/images/kopi-banyuatis.png", logoStyle: "coffee" },
  ngewedang: { client: "Ngiring Ngewedang", image: "/images/ngiring-ngewedang.png", logoStyle: "ngewedang" },
  farm: { client: "Puri Pangan Sejati", image: "/images/puri-pangan-sejati.png", logoStyle: "farm" },
};

const technologies = [
  { label: "PHP" },
  { label: "CodeIgniter", desktopOnly: true },
  { label: "React" },
  { label: "Next.js", desktopOnly: true },
  { label: "MySQL" },
];

export default async function PortfolioPage({ locale }: { locale: Locale }) {
  const { skip, hero, cv, nav, projects: projectCopy, about, experience: work, certificates: credentials, contact, backToTop } = getDictionary(locale);
  const erpDetails = {
    role: work.developer.role,
    technologies: "PHP, CodeIgniter 3, MySQL",
  };
  const projects = [
    {
      ...projectAssets.banyuatis,
      illustration: "returns",
      ...erpDetails,
      title: "ERP Kopi Banyuatis",
      description: projectCopy.banyuatis,
      contributions: projectCopy.contributions.banyuatis,
      caseStudyHref: banyuatisPaths[locale],
    },
    {
      ...projectAssets.ngewedang,
      illustration: "invoice",
      ...erpDetails,
      title: "ERP Ngiring Ngewedang",
      description: projectCopy.ngewedang,
      contributions: projectCopy.contributions.ngewedang,
    },
    {
      ...projectAssets.farm,
      illustration: "report",
      title: projectCopy.farmTitle,
      description: projectCopy.farm,
      role: work.developer.role,
      technologies: "PHP, Laravel, MySQL",
      contributions: projectCopy.contributions.farm,
    },
  ] as const;
  const experience = [
    { ...work.developer, company: "PT Guna Teknologi Nusantara" },
    { ...work.qa, company: "Dinas Komunikasi, Informatika dan Statistik Provinsi Bali" },
  ];
  const certificates = [
    { title: credentials.bnsp, issuer: "BNSP" },
    { title: "Certificate Business Intelligence Associate", issuer: "Logical Operations" },
  ];

  return (
    <>
      <a className="skip-link" href="#main">{skip}</a>
      <Navbar locale={locale} copy={nav} />
      <main id="main">
        <ScrollMotion />
        <section id="home" className="shell hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Ida Bagus Dwi Putra Purnawa</p>
            <h1 id="hero-title"><span>Full Stack</span> Web Developer.</h1>
            <p className="hero-description">{hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#portfolio">{hero.projects} <ArrowDown size={17} aria-hidden="true" /></a>
              <CvDownload locale={locale} title={hero.download} copy={cv} />
            </div>
            <ul className="tags hero-stack" aria-label={hero.stack}>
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
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${portraitSmall.src} 384w, ${portraitMedium.src} 700w, ${portraitLarge.src} 1080w`}
                  sizes="(max-width: 406px) calc(100vw - 60px), 346px"
                />
                <Image src={portraitFallback} alt={hero.portrait} fill unoptimized loading="eager" fetchPriority="high" />
              </picture>
            </div>
            <figcaption>{hero.location}</figcaption>
          </figure>
        </section>

        <section id="portfolio" className="shell section" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">{projectCopy.heading}</h2>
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
                  {"caseStudyHref" in project && (
                    <Link className="project-case-link" href={project.caseStudyHref}>
                      {banyuatisCaseStudy[locale].link} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
                <ProjectIllustration kind={project.illustration} copy={projectCopy.illustration} locale={locale} />
                <div className="project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-contributions">
                    <h4>{projectCopy.contributions.label}</h4>
                    <ul aria-label={projectCopy.contributions.label} role="list">
                      {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                    </ul>
                  </div>
                  <dl className="project-details">
                    <dt>{projectCopy.role}</dt>
                    <dd>{project.role}</dd>
                    <dt>{projectCopy.technology}</dt>
                    <dd>{project.technologies}</dd>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="shell section about" aria-labelledby="about-title">
          <div id="services">
            <h2 id="about-title">{about.heading}</h2>
            <p>{about.description}</p>
          </div>
          <div className="specialties" id="skills">
            {about.specialties.map(({ title, description }) => (
              <article key={title} data-scroll-motion>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="shell section split" aria-labelledby="experience-title">
          <h2 id="experience-title">{work.heading}</h2>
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
          <h2 id="certificates-title">{credentials.heading}</h2>
          <div className="credentials">
            {certificates.map(({ title, issuer }) => (
              <article key={title} data-scroll-motion>
                <h3>{title}</h3>
                <p>{issuer} · 2022 · {credentials.expired}</p>
              </article>
            ))}
          </div>
        </section>

        <ContactSection copy={contact} />
      </main>
      <footer className="shell footer">
        <p>© {new Date().getFullYear()} Ida Bagus Dwi Putra Purnawa</p>
        <a href="https://instagram.com/idabagusdwiputrapurnawa">Instagram <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href="#home">{backToTop} <ArrowUp size={15} aria-hidden="true" /></a>
      </footer>
    </>
  );
}

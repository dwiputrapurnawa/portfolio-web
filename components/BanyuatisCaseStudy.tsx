import { ArrowDown, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { banyuatisCaseStudy, banyuatisPaths } from "@/app/i18n/banyuatis-case-study";
import { getDictionary, type Locale } from "@/app/i18n/dictionaries";
import Navbar from "@/components/layout/Navbar";
import SalesReturnDemo from "@/components/sections/SalesReturnDemo";
import studyLogo from "@/public/images/kopi-banyuatis-study.webp";

export default function BanyuatisCaseStudy({ locale }: { locale: Locale }) {
  const copy = banyuatisCaseStudy[locale];
  const { nav, skip, projects } = getDictionary(locale);
  const { purchasing, sales, accounting } = projects.tags;
  const home = locale === "id" ? "/" : "/en";
  const alternateHref = banyuatisPaths[locale === "id" ? "en" : "id"];

  return (
    <>
      <a className="skip-link" href="#main">{skip}</a>
      <Navbar locale={locale} copy={nav} alternateHref={alternateHref} />
      <main className="shell case-study" id="main">
        <article aria-labelledby="case-title">
          <div className="case-study-actions">
            <Link className="button button-secondary" href={`${home}#portfolio`}>
              <ArrowLeft size={16} aria-hidden="true" /> {copy.back}
            </Link>
            <a className="button button-primary" href="#find-the-bug">
              {copy.challenge} <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>

          <header className="case-study-header">
            <div className="case-study-intro">
              <p className="eyebrow">{copy.label}</p>
              <h1 id="case-title">ERP Kopi Banyuatis</h1>
              <p className="case-study-summary">{copy.summary}</p>
              <ul className="tags" aria-label={projects.scope}>
                {[purchasing, sales, accounting].map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
            <div className="case-study-brand">
              <Image src={studyLogo} alt="" unoptimized />
            </div>
          </header>

          <div className="case-study-sections">
            {copy.sections.map(({ title, paragraphs, highlight }) => (
              <section className={highlight ? "case-study-section case-study-highlight" : "case-study-section"} key={title}>
                <h2>{title}</h2>
                <div>
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}
          </div>
          <SalesReturnDemo locale={locale} />
          <section className="queue-note" id="journal-queue" aria-labelledby="journal-queue-title">
            <p className="eyebrow">{copy.queueNote.label}</p>
            <h2 id="journal-queue-title">{copy.queueNote.title}</h2>
            <p>{copy.queueNote.intro}</p>
            <ol className="queue-flow" role="list">
              {copy.queueNote.steps.map(([title, detail], index) => (
                <li key={title} className={index === 1 ? "queue-flow-highlight" : undefined}>
                  {index > 0 && <ArrowDown className="queue-flow-arrow" size={18} aria-hidden="true" />}
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ol>
            <p>{copy.queueNote.retry}</p>
          </section>
        </article>
      </main>
    </>
  );
}

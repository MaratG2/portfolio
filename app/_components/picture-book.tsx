import Image from "next/image";
import Link from "next/link";
import type { Metadata, Viewport } from "next";
import copy from "../_content/picture-book.json";
import { links, maskroute, profiles, projectMeta, type Language } from "../_content/profile";
import s from "./picture-book.module.css";

const art = "/work/picture-book";

export const bookViewport: Viewport = { themeColor: "#f8f5ee", colorScheme: "light" };

export function bookMetadata(lang: Language): Metadata {
  const t = copy[lang];
  return {
    title: `${profiles[lang].name} · ${t.role}`,
    description: `${t.hero.join(" ")}. ${t.approach.join(" ")}`,
    robots: { index: false, follow: true },
    alternates: { languages: { ru: "https://maratg2.ru/test", en: "https://maratg2.ru/en/test" } },
  };
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className={s.textLink} href={href}>{children}<span aria-hidden="true">↗</span></a>;
}

function ProjectHeader({ name, lang }: { name: keyof typeof copy.timeSavedPercent; lang: Language }) {
  const percent: number | null = copy.timeSavedPercent[name];
  const t = copy[lang];
  const value = percent === null ? "XX%" : (percent / 100).toLocaleString(lang, { style: "percent", maximumFractionDigits: 2 });

  return (
    <header className={s.projectHeader}>
      <p className={s.projectName}>{name}</p>
      <dl className={s.saving}>
        <dt>{t.timeSaved}</dt>
        <dd><strong>{value}</strong>{percent === null && <small> · {t.pending}</small>}</dd>
      </dl>
    </header>
  );
}

function Work({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [filmAlt, storyAlt, fashionAlt] = t.mediaAlt;
  return (
    <section className={s.section} id="work" aria-labelledby="work-title">
      <h2 className={s.sectionTitle} id="work-title">{t.work}</h2>
      <article className={s.feature}>
        <div className={s.featureCopy}>
          <ProjectHeader name="Artillect" lang={lang} />
          <h3>{t.formatsTitle}</h3>
          <p>{t.formats}</p>
          <p>{t.prompts}</p>
          <ArrowLink href={links.artillect}>{t.visit}</ArrowLink>
        </div>
        <Image src={art + "/film.webp"} width={1350} height={900} sizes="(max-width: 740px) 92vw, 54vw" alt={filmAlt} className={s.film} />
      </article>
      <div className={s.pair}>
        <article id="adventarium" className={s.story}>
          <Image src={art + "/story.webp"} width={1020} height={680} sizes="(max-width: 700px) 92vw, 46vw" alt={storyAlt} />
          <ProjectHeader name="Adventarium" lang={lang} />
          <h3>{t.storyTitle}</h3>
          <p>{t.storyLines[0]}</p>
          <p className={s.note}>{t.storyLines[1]}</p>
        </article>
        <article className={s.story}>
          <Image src={art + "/fashion.webp"} width={1020} height={680} sizes="(max-width: 700px) 92vw, 46vw" alt={fashionAlt} />
          <ProjectHeader name="Model Agency" lang={lang} />
          <h3>{t.fashionTitle}</h3>
          <p>{t.fashionLine}</p>
        </article>
      </div>
    </section>
  );
}

function PersonalProjects({ lang }: { lang: Language }) {
  const t = copy[lang];
  return (
    <section className={s.section} aria-labelledby="personal-title">
      <h2 className={s.sectionTitle} id="personal-title">{t.personal}</h2>
      <div className={s.personalPair}>
        <article className={s.atelier}>
          <Image src={art + "/teapot.webp"} width={739} height={576} sizes="(max-width: 740px) 92vw, 45vw" alt={t.teapotAlt} />
          <ProjectHeader name="LocalAtelier" lang={lang} />
          <h3>{t.atelierTitle}</h3>
          <p>{t.atelierLine}</p>
          <p>{t.atelierHardware}</p>
          <ArrowLink href={projectMeta.LocalAtelier.repo}>{t.atelierLink}</ArrowLink>
        </article>
        <article className={s.mask} id="maskroute">
          <ProjectHeader name="MaskRoute" lang={lang} />
          <h3>{t.maskTitle}</h3>
          {t.maskLines.map(line => <p key={line}>{line}</p>)}
          <figure className={s.chart}>
            <figcaption>{t.chart}</figcaption>
            {[{ label: t.manual, lines: 153 }, { label: t.sdk, lines: 101 }].map(({ label, lines }) => (
              <div className={s.barRow} key={label}>
                <div className={s.barLabel}><span>{label}</span><strong>{lines}</strong></div>
                <div className={s.track} aria-hidden="true"><i style={{ width: `${100 * lines / 153}%` }} /></div>
              </div>
            ))}
          </figure>
          <details className={s.detail}>
            <summary>{t.checks}</summary>
            <dl className={s.checks}>
              <div><dt>{t.results[0]}</dt><dd>34/34</dd></div>
              <div><dt>{t.results[1]}<small>{t.context}</small></dt><dd>3/4</dd></div>
              <div><dt>{t.results[2]}</dt><dd>198</dd></div>
            </dl>
          </details>
          <div className={s.linkRow}>
            <ArrowLink href={maskroute.report}>{t.report}</ArrowLink>
            <ArrowLink href={maskroute.source}>{t.source}</ArrowLink>
          </div>
        </article>
      </div>
    </section>
  );
}

function Experience({ lang }: { lang: Language }) {
  const t = copy[lang];
  const jobs = profiles[lang].experience;
  return (
    <section className={s.section} id="experience" aria-labelledby="career-title">
      <h2 className={s.sectionTitle} id="career-title">{t.career}</h2>
      <ol className={s.jobs}>
        {jobs.map((job, index) => (
          <li key={job.company} className={s.job}>
            <div className={s.when}>
              <p>{job.period}</p>
              {index === 2 || index === 3 ? <p className={s.note}>{t.part}</p> : null}
            </div>
            <div className={s.jobTitle}>
              <h3>{index === 4 ? t.past : job.company}</h3>
              <p>{index === 1 ? "CTO" : index === 4 ? "Software Engineer" : job.role}</p>
              {index === 4 ? <p className={s.note}>C# · Unity</p> : null}
            </div>
            {index === 1 ? (
              <details className={s.detail}>
                <summary>{t.roleDetails}</summary>
                <ol className={s.shortList}><li>ML Engineer</li><li>Lead ML Engineer</li><li>CTO</li></ol>
              </details>
            ) : null}
            {index === 4 ? (
              <details className={s.detail}>
                <summary>{t.history}</summary>
                <ul className={s.shortList}>{job.company.split(" / ").map(team => <li key={team}>{team}</li>)}</ul>
              </details>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills({ lang }: { lang: Language }) {
  const t = copy[lang];
  const skills = profiles[lang].skills.map(skill => ({
    ...skill.pictureBook,
    tools: skill.tools.split(" / "),
  }));
  return (
    <div className={s.backgroundInfo}>
      <section aria-labelledby="skills-title">
        <h2 id="skills-title">{t.stack}</h2>
        {[...skills, ...t.otherSkills].map(skill => (
          <details className={s.detail} key={skill.title}>
            <summary>{skill.title}</summary>
            <ul className={s.practices}>{skill.practices.map(line => <li key={line}>{line}</li>)}</ul>
            {skill.tools.length > 0 && (
              <ul className={s.toolList}>{skill.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            )}
          </details>
        ))}
      </section>
      <section aria-labelledby="education-title">
        <h2 id="education-title">{t.education}</h2>
        <h3>{t.degree}</h3>
        <p>{t.university}</p>
        <p>{t.graduate}</p>
        <h3 className={s.languages}>{t.languages}</h3>
        {t.languageLevels.map(line => <p key={line}>{line}</p>)}
      </section>
    </div>
  );
}

export default function PictureBook({ lang }: { lang: Language }) {
  const t = copy[lang];
  const name = profiles[lang].name;
  const pdf = `/cv/marat-gazizulin-cv-${lang}.pdf`;
  return (
    <div className={s.book} id="top">
      <a className={s.skip} href="#main">{t.skip}</a>
      <header className={s.header}>
        <div className={s.masthead}>
          <a className={s.byline} href="#top">
            <Image src="/hero/portrait.webp" width={42} height={42} alt="" />{name}
          </a>
          <nav className={s.nav} aria-label={lang === "ru" ? "Разделы" : "Sections"}>
            {["work", "experience", "contact"].map((id, i) => <a href={`#${id}`} key={id}>{t.nav[i]}</a>)}
          </nav>
          <nav className={s.lang} aria-label={lang === "ru" ? "Язык" : "Language"}>
            <Link href="/test" hrefLang="ru" lang="ru" aria-current={lang === "ru" ? "page" : undefined}>RU</Link>
            <Link href="/en/test" hrefLang="en" lang="en" aria-current={lang === "en" ? "page" : undefined}>EN</Link>
          </nav>
        </div>
      </header>
      <main id="main" className={s.container}>
        <section className={s.hero} aria-labelledby="cover-title">
          <div className={s.heroCopy}>
            <p className={s.role}>{t.role}</p>
            <h1 id="cover-title">{t.hero[0]} <em>{t.hero[1]}</em></h1>
            <div className={s.approach}>{t.approach.map(line => <p key={line}>{line}</p>)}</div>
            <div className={s.heroLinks}>
              <a className={s.primary} href="#work">{t.projects}<span aria-hidden="true">↓</span></a>
              <a className={s.pdf} href={pdf} download>{t.pdf}</a>
            </div>
          </div>
          <Image preload src={art + "/press.webp"} width={1350} height={900} sizes="(max-width: 740px) 92vw, (max-width: 1350px) 51vw, 670px" alt={t.coverAlt} className={s.press} />
        </section>
        <Work lang={lang} />
        <PersonalProjects lang={lang} />
        <Experience lang={lang} />
        <Skills lang={lang} />
      </main>
      <footer className={s.footer} id="contact">
        <div className={s.contactInner}>
          <div>
            <h2>{t.contact}</h2>
            <a href={links.email} className={s.primary}>{t.mail}<span aria-hidden="true">↗</span></a>
            <a href={links.email} className={s.address}>{links.emailAddress}</a>
          </div>
          <div className={s.footerLinks}>
            <ArrowLink href={links.telegram}>Telegram</ArrowLink>
            <ArrowLink href={links.github}>GitHub</ArrowLink>
            <ArrowLink href={links.linkedin}>LinkedIn</ArrowLink>
            <ArrowLink href={links.hh}>hh.ru</ArrowLink>
          </div>
        </div>
        <div className={s.colophon}><span>{name}</span><a href="#top">{t.top} <span aria-hidden="true">↑</span></a></div>
      </footer>
    </div>
  );
}

import { Download } from "lucide-react";
import { useState, type ReactNode } from "react";
import PageTransition from "@/src/components/layout/PageTransition";
import ContactCTA from "@/src/components/sections/ContactCTA";
import Seo from "@/src/components/Seo";
import ExternalLink from "@/src/components/ui/ExternalLink";
import Reveal from "@/src/components/ui/Reveal";
import SectionHeading from "@/src/components/ui/SectionHeading";
import {
  community,
  cvFiles,
  education,
  headline,
  jobs,
  projects,
  security,
  skills,
  spokenLanguages,
  summary,
  tools,
  ui,
  type Lang,
} from "@/src/data/cv";
import { profile } from "@/src/data/profile";
import { cn } from "@/src/lib/utils";

const STORAGE_KEY = "cv-lang";
type L = Record<Lang, string>;

const tr = (v: string | L, lang: Lang) => (typeof v === "string" ? v : v[lang]);

/** Chaque mention de l'entreprise (« JOSAR Technology & Industry » ou « JOSAR ») renvoie vers son site. */
function withCompanyLink(text: string): ReactNode {
  const parts = text.split(/(JOSAR(?: Technology & Industry)?)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 ? (
      <ExternalLink key={i} href={profile.companyUrl} className="text-fg">
        {part}
      </ExternalLink>
    ) : (
      part
    ),
  );
}

/** Langue initiale : le choix mémorisé, sinon celle du navigateur (français par défaut). */
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    /* stockage indisponible */
  }
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "fr";
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="eyebrow flex items-center gap-3">
      <span className="h-1.5 w-1.5 bg-accent" aria-hidden />
      {children}
    </h2>
  );
}

export default function CvPage() {
  const [lang, setLang] = useState<Lang>(initialLang);

  const choose = (next: Lang) => {
    setLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* stockage indisponible */
    }
  };

  return (
    <PageTransition>
      <Seo
        title="CV | Ernest Katumbi — INTCONTROL"
        description="CV d'Ernest Katumbi (INTCONTROL), développeur full-stack et responsable technique : expérience, compétences et formation, en français et en anglais (PDF)."
        path="/cv"
      />

      <section className="container-x pt-36 sm:pt-44">
        <SectionHeading
          as="h1"
          index="04"
          label="CV"
          title={[
            { text: `${ui.titleA[lang]}` },
            { text: ui.titleB[lang], className: "serif-accent text-accent" },
          ]}
          intro={ui.intro[lang]}
        />

        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-4">
          <div role="group" aria-label={ui.langLabel[lang]} className="inline-flex rounded-full border border-line p-1">
            {(["fr", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => choose(code)}
                className={cn(
                  "min-h-10 rounded-full px-5 font-mono text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300",
                  lang === code ? "bg-invert text-invert-fg" : "text-muted hover:text-fg",
                )}
              >
                {code === "fr" ? "Français" : "English"}
              </button>
            ))}
          </div>
          <a href={cvFiles[lang]} download className="btn-primary group">
            <Download className="h-4 w-4" />
            {ui.download[lang]}
          </a>
        </Reveal>

        <div lang={lang} className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Colonne principale */}
          <div className="space-y-14 lg:col-span-7">
            <div>
              <p className="text-2xl font-semibold tracking-tight sm:text-3xl">{profile.name}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-accent">{headline[lang]}</p>
            </div>

            <section>
              <Heading>{ui.profile[lang]}</Heading>
              <p className="mt-5 text-lg leading-relaxed text-muted">{withCompanyLink(summary[lang])}</p>
            </section>

            <section>
              <Heading>{ui.experience[lang]}</Heading>
              <ol className="mt-5 border-t border-line">
                {jobs.map((job, i) => (
                  <li key={`${job.org}-${i}`} className="border-b border-line">
                    <Reveal y={12} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">{tr(job.role, lang)}</h3>
                        <p className="mt-1 text-sm italic text-muted">{withCompanyLink(tr(job.org, lang))}</p>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                          {job.points.map((p) => (
                            <li key={p.en} className="flex gap-3">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                              <span>{withCompanyLink(p[lang])}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {job.period[lang] && <span className="chip h-fit self-start">{job.period[lang]}</span>}
                    </Reveal>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <Heading>{ui.projects[lang]}</Heading>
              <dl className="mt-5 space-y-4">
                {projects.map((p) => (
                  <Reveal key={p.name} y={10}>
                    <dt className="font-semibold">{p.name}</dt>
                    <dd className="text-sm leading-relaxed text-muted">{p.text[lang]}</dd>
                  </Reveal>
                ))}
              </dl>
            </section>

            <section>
              <Heading>{ui.security[lang]}</Heading>
              <p className="mt-5 text-sm leading-relaxed text-muted">{security.text[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {security.tools.map((t) => (
                  <li key={t} className="chip font-mono">
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Colonne latérale */}
          <aside className="space-y-14 lg:col-span-4 lg:col-start-9">
            <section>
              <Heading>{ui.skills[lang]}</Heading>
              <div className="mt-5 space-y-5">
                {skills.map((group) => (
                  <div key={group.title.en}>
                    <h3 className="text-sm font-semibold">{group.title[lang]}</h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={tr(item, "en")} className="chip font-mono">
                          {tr(item, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <Heading>{ui.languages[lang]}</Heading>
              <ul className="mt-5 space-y-4">
                {spokenLanguages.map((l) => (
                  <li key={l.name.en}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium">{l.name[lang]}</span>
                      <span className="text-muted">{l.level[lang]}</span>
                    </div>
                    <div className="mt-1.5 h-1 rounded-full bg-surface-strong" aria-hidden>
                      <div className="h-full rounded-full bg-accent" style={{ width: `${l.score * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>{ui.education[lang]}</Heading>
              <ul className="mt-5 space-y-5">
                {education.map((e) => (
                  <li key={e.title.en}>
                    <p className="text-sm font-semibold">{e.title[lang]}</p>
                    <p className="mt-0.5 font-mono text-xs text-accent">{e.period[lang]}</p>
                    <p className="mt-0.5 text-sm italic text-muted">{e.place}</p>
                    {e.note && <p className="text-sm text-muted">{e.note[lang]}</p>}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>{ui.community[lang]}</Heading>
              <div className="mt-5">
                <p className="text-sm font-semibold">{community.role[lang]}</p>
                <p className="mt-0.5 font-mono text-xs text-accent">{community.period[lang]}</p>
                <p className="mt-0.5 text-sm italic text-muted">{community.name}</p>
                <p className="text-sm text-muted">{community.text[lang]}</p>
              </div>
            </section>

            <section>
              <Heading>{ui.tools[lang]}</Heading>
              <dl className="mt-5 space-y-3">
                {tools.map((t) => (
                  <div key={t.title.en}>
                    <dt className="text-sm font-semibold">{t.title[lang]}</dt>
                    <dd className="text-sm text-muted">{t.items[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </div>
      </section>

      <ContactCTA />
    </PageTransition>
  );
}

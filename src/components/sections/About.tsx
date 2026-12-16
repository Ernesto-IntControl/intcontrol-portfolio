import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import HeroIllustration from "@/src/components/sections/HeroIllustration";
import ExternalLink from "@/src/components/ui/ExternalLink";
import Reveal from "@/src/components/ui/Reveal";
import { education, experience, profile, stats, type Stat } from "@/src/data/profile";
import { EASE_OUT_EXPO } from "@/src/lib/motion";
import { cn } from "@/src/lib/utils";

const strong = "font-medium text-fg";

export default function About({ className }: { className?: string }) {
  return (
    <div className={cn("grid items-start gap-12 lg:grid-cols-12 lg:gap-14", className)}>
      <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
        {/* La même illustration que sur l'accueil : le personnage en croquis puis en couleur */}
        <div className="overflow-x-clip lg:overflow-x-visible h-[min(62svh,480px)] sm:h-[min(64svh,560px)] lg:h-[min(70svh,600px)]">
          <HeroIllustration className="h-full" />
        </div>
      </Reveal>

      <div className="lg:col-span-7 lg:col-start-6">
        <Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-muted sm:text-xl">
            <p>
              Je suis <span className={strong}>{profile.name}</span>, plus connu sous le nom d'
              <span className={strong}>{profile.alias}</span>. Je code depuis Kolwezi, en République Démocratique du
              Congo, et ce qui me motive est simple : construire ici des outils que les gens utilisent vraiment, au
              quotidien.
            </p>
            <p>
              Aujourd'hui <span className={strong}>{profile.role}</span> chez{" "}
              <ExternalLink href={profile.companyUrl} className="font-medium text-accent">
                {profile.company}
              </ExternalLink>
              , je pilote la partie technique des
              produits, de l'architecture jusqu'à la qualité du code livré. Mon terrain de jeu : le web moderne en
              JavaScript (<span className={strong}>Next.js</span>, <span className={strong}>NestJS</span>,{" "}
              <span className={strong}>GraphQL</span>), le mobile avec <span className={strong}>Expo</span> ou{" "}
              <span className={strong}>Flutter</span>, et <span className={strong}>.NET</span> quand un projet l'exige.
            </p>
            <p>
              Chaque projet commence au plus près du besoin : le problème à résoudre, les personnes qui utiliseront le
              produit, les priorités. Cadrage, parcours utilisateurs et backlog font partie de mon quotidien, au même
              titre que l'architecture et le code :{" "}
              <span className="serif-accent text-[1.15em] text-fg">des produits pensés avant d'être construits.</span>
            </p>
          </div>
        </Reveal>

        <dl className="mt-12 grid grid-cols-3 border-y border-line">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.08}
              className="border-line py-6 pr-3 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4 sm:[&:not(:first-child)]:pl-6"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Counter stat={stat} />
                <span className="mt-1 block text-xs text-muted sm:text-sm">{stat.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>

        <div className="mt-12">
          <h2 className="eyebrow">Parcours</h2>
          <ol className="mt-4 border-t border-line">
            {experience.map((item, i) => (
              <li key={item.company} className="border-b border-line">
                <Reveal delay={i * 0.08} y={12} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {item.role}{" "}
                      <span className="font-normal text-accent">
                        ·{" "}
                        {item.url ? <ExternalLink href={item.url}>{item.company}</ExternalLink> : item.company}
                      </span>
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                  <span className="chip h-fit self-start">
                    {item.current && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />}
                    {item.period}
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12">
          <h2 className="eyebrow">Formation</h2>
          <ol className="mt-4 border-t border-line">
            {education.map((item, i) => (
              <li key={item.school} className="border-b border-line">
                <Reveal delay={i * 0.08} y={12} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {item.degree}{" "}
                      <span className="font-normal text-accent">
                        · <ExternalLink href={item.url}>{item.school}</ExternalLink>
                      </span>
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 self-start sm:flex-col sm:items-end">
                    <span className="chip h-fit">
                      {item.current && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />}
                      {item.period}
                    </span>
                    <span className="chip h-fit">{item.level}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Message à la nouvelle génération */}
        <Reveal delay={0.1}>
          <figure className="mt-12 border-l-2 border-accent pl-6 sm:pl-8">
            <p className="eyebrow text-accent">À la nouvelle génération</p>
            <blockquote className="mt-4 text-[clamp(1.3rem,2.6vw,1.75rem)] leading-snug tracking-[-0.02em] text-fg">
              Vous n'avez pas besoin d'attendre la permission pour commencer. Un ordinateur, de la curiosité et de la
              constance suffisent pour bâtir des choses qui comptent.{" "}
              <span className="serif-accent text-accent">Le futur du numérique s'écrit aussi depuis chez nous</span>, et
              il a besoin de vous.
            </blockquote>
            <figcaption className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              — {profile.name}, {profile.alias}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </div>
  );
}

/** Chiffre qui défile jusqu'à sa valeur à l'entrée dans le viewport (écrit dans le DOM, sans rendu React). */
export function Counter({ stat, className }: { stat: Stat; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const format = (v: number) => `${stat.prefix ?? ""}${Math.round(v)}${stat.suffix ?? ""}`;

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: EASE_OUT_EXPO,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <span
      ref={ref}
      className={cn("block whitespace-nowrap text-3xl font-semibold tabular-nums tracking-[-0.05em] text-fg sm:text-5xl", className)}
    >
      {format(stat.value)}
    </span>
  );
}

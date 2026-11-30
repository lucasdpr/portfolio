import type { CSSProperties } from "react";
import { ArrowDown, DownloadSimple, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { BrandIcon } from "@/components/ui/brand-icon";
import { CountUp } from "@/components/ui/count-up";
import { LocalTime } from "@/components/ui/local-time";
import { getFacts, profile, socialLinks } from "@/lib/data";
import { HeroField, RendererBadge } from "./hero-field";

const delay = (ms: number) => ({ "--d": ms }) as CSSProperties;

/** O que eu construo (gira embaixo do título). Tudo tem projeto de verdade por trás. */
const BUILDS = ["sistemas web", "APIs REST", "PWAs offline", "bots para Discord", "IA com RAG"];

export function Hero() {
  const facts = getFacts();
  const github = socialLinks.find((link) => link.slug === "github")?.href;
  const linkedin = socialLinks.find((link) => link.slug === "linkedin")?.href;

  return (
    <section id="inicio" aria-label="Apresentação" className="relative isolate overflow-hidden">
      <HeroField />
      {/* Garante leitura do texto por cima do campo de pontos. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_42%_at_22%_30%,color-mix(in_oklab,var(--bg)_85%,transparent)_35%,transparent_72%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="shell flex min-h-[100svh] flex-col pb-8 pt-28 md:pt-32">
        <div className="max-w-4xl">
          {profile.availableForWork && (
            <p className="enter flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted" style={delay(0)}>
              <span aria-hidden="true" className="pulse size-2 rounded-full bg-ok" />
              <span className="text-fg">Disponível para vagas full stack</span>
              <span aria-hidden="true" className="text-subtle">/</span>
              <span>{profile.city}</span>
              <span aria-hidden="true" className="text-subtle">/</span>
              <span className="font-mono text-[0.8rem]">
                <LocalTime />
              </span>
            </p>
          )}

          <p className="eyebrow enter mt-8" style={delay(60)}>
            {profile.shortName} — {profile.role}
          </p>
          <h1 className="display enter-title mt-4 max-w-[19ch] text-fg">
            {profile.headline}
          </h1>
          <p className="enter mt-5 flex flex-wrap items-baseline gap-x-2.5 text-xl font-medium tracking-tight text-muted sm:text-2xl" style={delay(180)}>
            <span>Eu construo</span>
            <span className="rotator text-accent" aria-hidden="true">
              <span className="rotator-track">
                {[...BUILDS, BUILDS[0]].map((word, index) => (
                  <span key={`${word}-${index}`}>{word}</span>
                ))}
              </span>
            </span>
            <span className="sr-only">{BUILDS.join(", ")}</span>
          </p>
          <p className="lead enter mt-5 max-w-[62ch]" style={delay(240)}>
            {profile.bio[0]}
          </p>

          <ul aria-label="Stack principal" className="enter mt-6 flex flex-wrap gap-1.5" style={delay(300)}>
            {profile.mainStack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>

          <div className="enter mt-8 flex flex-wrap items-center gap-3" style={delay(380)}>
            <a href="#projetos" className="btn btn-primary">
              Ver projetos
              <ArrowDown size={15} weight="bold" />
            </a>
            <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn-ghost">
              <DownloadSimple size={16} weight="bold" />
              Baixar currículo
            </a>
            {github && (
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn btn-ghost btn-icon">
                <BrandIcon slug="github" size={18} />
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn btn-ghost btn-icon">
                <LinkedinLogo size={19} weight="fill" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-auto pt-16">
          <dl className="enter grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4" style={delay(480)}>
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col bg-[color-mix(in_oklab,var(--bg)_72%,transparent)] p-4 backdrop-blur-md md:p-5">
                <dt className="mt-1 text-xs leading-snug text-muted md:text-[0.82rem]">{fact.label}</dt>
                <dd className="order-first font-mono text-2xl font-semibold tracking-tight text-fg md:text-[1.75rem]">
                  <CountUp value={fact.value} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex min-h-5 items-center justify-end">
            <RendererBadge />
          </div>
        </div>
      </div>
    </section>
  );
}

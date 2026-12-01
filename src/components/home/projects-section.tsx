import Link from "next/link";
import Image from "next/image";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowUpRight, Globe, LockSimple } from "@phosphor-icons/react/dist/ssr";
import { RealBadge } from "@/components/ui/real-badge";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { ProjectShot } from "@/components/ui/project-shot";
import { Section, SectionHeading } from "@/components/ui/section";
import { projectHref, shotTransitionName } from "@/lib/navigation";
import { categoryLabel, displayUrl, getProjects, type ResolvedProject } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * lead: o print define a altura da linha (16:10).
 * fill: o print estica para acompanhar o card vizinho (só no desktop).
 * normal: cards menores, números alinhados embaixo.
 */
type CardVariant = "lead" | "fill" | "normal";

function ProjectCard({ project, variant, className = "" }: { project: ResolvedProject; variant: CardVariant; className?: string }) {
  const facts = project.stats?.slice(0, 3);
  const featured = variant !== "normal";
  const fill = variant === "fill";
  const sizes = featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 50vw, 100vw";
  return (
    <Link
      href={projectHref(project.slug)}
      transitionTypes={["nav-forward"]}
      data-spotlight
      style={{ "--project": project.accent, "--spot": project.accent } as CSSProperties}
      className={`spotlight reveal group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface bg-[radial-gradient(120%_70%_at_50%_0%,color-mix(in_oklab,var(--project)_11%,transparent),transparent_65%)] p-2 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[var(--shadow-lg)] ${className}`}
    >
      {/* Brilho na cor do projeto, só no hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-(--project) transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
      <ViewTransition name={shotTransitionName(project.slug)} share="morph" default="none">
        <BrowserFrame url={displayUrl(project)} className={`reveal-clip ${fill ? "lg:flex lg:flex-1 lg:flex-col" : ""}`}>
          <div className={`preview-frame relative aspect-[16/10] overflow-hidden ${fill ? "lg:aspect-auto lg:flex-1" : ""}`}>
            <ProjectShot
              image={project.cover}
              title={project.title}
              accent={project.accent}
              sizes={sizes}
              className={`transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.025] ${project.fullPage ? "pointer-fine:group-hover:opacity-0" : ""}`}
            />
            {/* Com mouse: no hover, o print da página inteira desce sozinho. */}
            {project.fullPage && (
              <Image
                src={project.fullPage.src}
                alt=""
                width={project.fullPage.width}
                height={project.fullPage.height}
                sizes={sizes}
                className="preview-pan absolute inset-x-0 top-0 hidden h-auto w-full opacity-0 transition-opacity duration-500 pointer-fine:block pointer-fine:group-hover:opacity-100"
              />
            )}
          </div>
        </BrowserFrame>
      </ViewTransition>

      <div className={`flex flex-col px-3 pb-3 pt-5 sm:px-4 ${featured ? "" : "flex-1"}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="eyebrow flex items-center gap-2">
              <span className="font-semibold text-project">{pad(project.index + 1)}</span>
              {categoryLabel(project)} · {project.year}
            </p>
            {project.real && <RealBadge />}
          </div>
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-fg group-hover:text-bg"
          >
            <ArrowUpRight size={14} weight="bold" className="transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>
        <h3 className={`mt-3 font-semibold tracking-tight text-fg ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{project.title}</h3>
        <p className="mt-2 max-w-[52ch] text-[0.95rem] leading-relaxed text-muted">{project.headline}</p>

        <div className="mt-auto pt-5">
          {facts ? (
            <dl className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
              {facts.map((stat) => (
                <div key={stat.label} className="flex flex-row-reverse items-baseline justify-end gap-2">
                  <dt className="text-xs text-muted">{stat.label}</dt>
                  <dd className="font-mono text-base font-semibold text-fg">{stat.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul aria-label="Tecnologias" className="flex flex-wrap gap-1.5 border-t border-line pt-4">
              {project.tags.slice(0, 4).map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {!project.liveUrl && !project.repoUrl && project.note && (
            <p className="mt-3 flex items-center gap-1.5 text-xs text-subtle">
              <LockSimple size={12} weight="bold" /> {project.note}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

function SiteRow({ project }: { project: ResolvedProject }) {
  return (
    <li className="reveal relative">
      <Link
        href={projectHref(project.slug)}
        transitionTypes={["nav-forward"]}
        style={{ "--project": project.accent } as CSSProperties}
        className="group grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-center gap-4 rounded-xl py-4 transition-colors hover:bg-[color-mix(in_oklab,var(--project)_7%,transparent)] sm:px-2 sm:grid-cols-[8.5rem_minmax(0,1fr)_auto] md:grid-cols-[9.5rem_minmax(0,1.1fr)_minmax(0,1fr)_4rem_auto] md:gap-6"
      >
        <span className="relative block aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface-2">
          {project.cover && (
            <Image
              src={project.cover.src}
              alt=""
              fill
              sizes="152px"
              className="object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-[color-mix(in_oklab,var(--project)_62%,var(--fg))] sm:text-2xl">
            {project.title}
          </span>
          {project.real && <RealBadge className="mt-1.5" />}
          <span className="mt-1 block text-sm text-muted md:hidden">{project.headline}</span>
        </span>
        <span className="hidden text-sm leading-relaxed text-muted md:block">{project.headline}</span>
        <span className="hidden font-mono text-xs text-subtle md:block">{project.year}</span>
        <span className="flex items-center gap-2">
          {/* Reserva o lugar do botão do site, que fica por cima do link da linha. */}
          <span aria-hidden="true" className="size-9" />
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-fg group-hover:text-bg"
          >
            <ArrowUpRight size={14} weight="bold" className="transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </span>
      </Link>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Abrir o site ${project.title} (nova aba)`}
          title="Abrir o site"
          className="absolute right-[2.75rem] top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-bg text-fg transition-colors hover:bg-fg hover:text-bg sm:right-[3.25rem]"
        >
          <Globe size={16} weight="bold" />
        </a>
      )}
    </li>
  );
}

/**
 * Larguras dos cards depois dos dois em destaque (grade de 12 colunas):
 * linhas de 2, mais largas, para os primeiros, e linhas de 3 no resto, de
 * um jeito que a última linha sempre fecha. No tablet (2 colunas), um card
 * que sobraria sozinho ocupa a linha inteira.
 */
function normalSpans(count: number) {
  const pairs = count === 1 ? 1 : [0, 2, 1][count % 3];
  return Array.from({ length: count }, (_, i) => {
    const lastOdd = count % 2 === 1 && i === count - 1;
    return `${lastOdd ? "sm:col-span-2 " : ""}${i < pairs * 2 ? "lg:col-span-6" : "lg:col-span-4"}`;
  });
}

export function ProjectsSection() {
  const all = getProjects();
  const systems = all.filter((project) => project.category === "sistema");
  const sites = all.filter((project) => project.category === "site");
  const live = all.filter((project) => project.liveUrl).length;
  const real = all.filter((project) => project.real).length;
  const spans = normalSpans(Math.max(0, systems.length - 2));

  return (
    <Section id="projetos" label="Projetos">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading label="Projetos" title="O que eu já construí.">
          {all.length} projetos — {systems.length} sistemas e {sites.length} sites. {real} foram feitos para demandas reais de clientes e da empresa, e {live} estão no ar. Cada um tem uma página com o problema, a solução e os números.
        </SectionHeading>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {systems.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            variant={i === 0 ? "lead" : i === 1 ? "fill" : "normal"}
            className={i === 0 ? "sm:col-span-2 lg:col-span-7" : i === 1 ? "sm:col-span-2 lg:col-span-5" : spans[i - 2]}
          />
        ))}
      </div>

      <div className="mt-24">
        <div className="reveal flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">Sites para clientes e demos</h3>
          <p className="font-mono text-xs text-subtle">{pad(sites.length)} sites</p>
        </div>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {sites.map((project) => (
            <SiteRow key={project.slug} project={project} />
          ))}
        </ul>
      </div>
    </Section>
  );
}

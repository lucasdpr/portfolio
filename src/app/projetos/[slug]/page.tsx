import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle, LockSimple } from "@phosphor-icons/react/dist/ssr";
import { ProjectGallery } from "@/components/project/project-gallery";
import { BrandIcon, slugForTag } from "@/components/ui/brand-icon";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { ProjectShot } from "@/components/ui/project-shot";
import { RealBadge } from "@/components/ui/real-badge";
import { profile, projects } from "@/lib/data";
import { projectHref, shotTransitionName } from "@/lib/navigation";
import { categoryLabel, displayUrl, getAdjacentProjects, getProject } from "@/lib/projects";
import { SITE_URL } from "@/lib/site-url";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title} · ${profile.shortName}`;
  return {
    title: project.title,
    description: project.headline,
    alternates: { canonical: projectHref(slug) },
    openGraph: { type: "article", url: projectHref(slug), title, description: project.headline },
    twitter: { card: "summary_large_image", title, description: project.headline },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Mesmo mapa de direção da home: ir adiante desliza para a esquerda, voltar para a direita. */
const directional = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);
  const builtTitle = project.problem ? "O que eu construí" : "O projeto";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.headline,
    description: project.description,
    url: `${SITE_URL}${projectHref(slug)}`,
    image: project.cover ? `${SITE_URL}${project.cover.src}` : undefined,
    dateCreated: project.year.slice(0, 4),
    keywords: project.tags.join(", "),
    author: { "@type": "Person", name: profile.fullName, url: SITE_URL },
  };

  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      <article style={{ "--project": project.accent } as CSSProperties}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

        <div className="shell pt-24 md:pt-28">
          <Link
            href="/#projetos"
            transitionTypes={["nav-back"]}
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft size={14} weight="bold" className="transition-transform group-hover:-translate-x-0.5" />
            Todos os projetos
          </Link>

          <header className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="eyebrow enter flex flex-wrap items-center gap-2">
                <span className="font-semibold text-project">{pad(project.index + 1)}</span>
                <span className="text-subtle">/ {pad(projects.length)}</span>
                <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
                {categoryLabel(project)} · {project.year}
                {project.real && <RealBadge className="ml-1" />}
              </p>
              <h1 className="display enter mt-5 text-fg" style={{ "--d": 60 } as CSSProperties}>
                {project.title}
              </h1>
              <p className="lead enter mt-5 max-w-2xl" style={{ "--d": 140 } as CSSProperties}>
                {project.headline}
              </p>
            </div>
            {/* Em coluna: a coluna fica só da largura dos botões e não espreme o título. */}
            <div className="enter flex flex-col items-start gap-3 lg:items-end" style={{ "--d": 220 } as CSSProperties}>
              {(project.liveUrl || project.repoUrl) && (
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                      Ver ao vivo <ArrowUpRight size={14} weight="bold" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                      <BrandIcon slug="github" size={16} /> Código
                    </a>
                  )}
                </div>
              )}
              {project.note && (
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  {!project.liveUrl && !project.repoUrl && <LockSimple size={13} weight="bold" />}
                  {project.note}
                </p>
              )}
            </div>
          </header>

          <ViewTransition name={shotTransitionName(project.slug)} share="morph" default="none">
            <BrowserFrame url={displayUrl(project)} className="mt-12">
              <div className="relative aspect-[16/10] overflow-hidden">
                <ProjectShot
                  image={project.cover}
                  title={project.title}
                  accent={project.accent}
                  alt={`Tela principal do ${project.title}`}
                  sizes="(min-width: 1240px) 1144px, 100vw"
                  priority
                />
              </div>
            </BrowserFrame>
          </ViewTransition>
        </div>

        <div className="shell grid gap-14 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div className="min-w-0 space-y-16">
            {project.problem && (
              <section className="reveal">
                <h2 className="eyebrow !text-[color-mix(in_oklab,var(--project)_62%,var(--fg))]">O problema</h2>
                <p className="mt-4 text-2xl font-medium leading-snug tracking-tight text-fg md:text-[1.7rem]">{project.problem}</p>
              </section>
            )}

            <section className="reveal">
              <h2 className="eyebrow">{builtTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{project.description}</p>
            </section>

            {project.highlights && (
              <section className="reveal">
                <h2 className="eyebrow">Destaques técnicos</h2>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3.5 py-4 leading-relaxed text-fg">
                      <CheckCircle size={19} weight="fill" className="mt-0.5 shrink-0 text-project" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.fullPage && (
              <section className="reveal">
                <h2 className="eyebrow">A tela inteira</h2>
                <p className="mt-3 text-sm text-muted">O print desce sozinho conforme você rola a página.</p>
                <BrowserFrame url={displayUrl(project)} className="mt-5">
                  <div
                    role="region"
                    aria-label={`Página inteira do ${project.title}`}
                    tabIndex={0}
                    className="scroll-pan-frame relative"
                    style={{ "--frame-h": "min(72svh, 640px)" } as CSSProperties}
                  >
                    <Image
                      src={project.fullPage.src}
                      alt={`Página inteira do ${project.title}`}
                      width={project.fullPage.width}
                      height={project.fullPage.height}
                      sizes="(min-width: 1240px) 760px, 100vw"
                      className="scroll-pan block h-auto w-full"
                    />
                  </div>
                </BrowserFrame>
              </section>
            )}

            {project.screens.length > 0 && (
              <section className="reveal">
                <h2 className="eyebrow">Outras telas</h2>
                <div className="mt-5">
                  <ProjectGallery images={project.screens} title={project.title} />
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
            {project.stats && (
              <dl
                className="grid grid-cols-(--cols) gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-1"
                style={{ "--cols": `repeat(${project.stats.length}, minmax(0, 1fr))` } as CSSProperties}
              >
                {project.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col bg-surface p-4">
                    <dt className="mt-1 text-xs leading-snug text-muted">{stat.label}</dt>
                    <dd className="order-first font-mono text-2xl font-semibold tracking-tight text-fg">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div>
              <h2 className="eyebrow">Stack</h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => {
                  const icon = slugForTag(tag);
                  return (
                    <li key={tag} className="chip group !text-[0.75rem] !text-fg">
                      {icon ? (
                        <BrandIcon slug={icon} size={13} className="text-muted transition-colors group-hover:text-(--brand)" />
                      ) : (
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-(--project)" />
                      )}
                      {tag}
                    </li>
                  );
                })}
              </ul>
            </div>

            <dl className="space-y-3 border-t border-line pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Tipo</dt>
                <dd className="text-fg">{categoryLabel(project)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Ano</dt>
                <dd className="font-mono text-fg">{project.year}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Endereço</dt>
                <dd className="truncate text-right font-mono text-xs text-fg">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                      {displayUrl(project)}
                    </a>
                  ) : (
                    "interno"
                  )}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <nav aria-label="Outros projetos" className="border-t border-line">
          <div className="shell cross grid sm:grid-cols-2">
            <Link
              href={projectHref(previous.slug)}
              transitionTypes={["nav-back"]}
              className="group flex flex-col gap-2 border-line py-10 sm:border-r sm:pr-8"
            >
              <span className="eyebrow flex items-center gap-2">
                <ArrowLeft size={13} weight="bold" className="transition-transform group-hover:-translate-x-0.5" /> Anterior
              </span>
              <span className="text-2xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">{previous.title}</span>
            </Link>
            <Link
              href={projectHref(next.slug)}
              transitionTypes={["nav-forward"]}
              className="group flex flex-col items-end gap-2 border-t border-line py-10 text-right sm:border-t-0 sm:pl-8"
            >
              <span className="eyebrow flex items-center gap-2">
                Próximo <ArrowRight size={13} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-2xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">{next.title}</span>
            </Link>
          </div>
        </nav>
      </article>
    </ViewTransition>
  );
}

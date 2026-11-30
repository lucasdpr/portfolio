import Link from "next/link";
import { cacheLife } from "next/cache";
import { LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { BrandIcon } from "@/components/ui/brand-icon";
import { LocalTime } from "@/components/ui/local-time";
import { profile, projects, socialLinks } from "@/lib/data";
import { projectHref, SECTIONS } from "@/lib/navigation";
import { LogoMark } from "./logo";

/** Ano atual guardado em cache (Cache Components não deixa ler o relógio no HTML estático). */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "text-sm text-muted transition-colors hover:text-fg";

export async function SiteFooter() {
  const year = await currentYear();
  const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
  const social = socialLinks.filter((link) => link.slug !== "email");

  return (
    <footer className="border-t border-line">
      <div className="shell cross grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-fg">
            <LogoMark />
            {profile.shortName}
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted">{profile.role}. Sistemas web, APIs e PWAs offline.</p>
          <p className="mt-5 flex items-center gap-2 font-mono text-xs text-muted">
            {profile.city} · <LocalTime />
          </p>
        </div>

        <nav aria-label="Seções do rodapé">
          <p className="eyebrow">Navegar</p>
          <ul className="mt-4 space-y-2.5">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <Link href={`/#${section.id}`} className={linkClass}>
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Projetos">
          <p className="eyebrow">Projetos</p>
          <ul className="mt-4 space-y-2.5">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={projectHref(project.slug)} transitionTypes={["nav-forward"]} className={linkClass}>
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Contato</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass}>
                {profile.email}
              </a>
            </li>
            {social.map((link) => (
              <li key={link.slug}>
                <a href={link.href} target="_blank" rel="noreferrer" className={`group inline-flex items-center gap-2 ${linkClass}`}>
                  {link.slug === "linkedin" ? (
                    <LinkedinLogo size={16} weight="fill" />
                  ) : (
                    <BrandIcon slug={link.slug} size={15} className="transition-colors group-hover:text-(--brand)" />
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 font-mono text-[0.7rem] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {profile.fullName}
          </span>
          <span>
            Next.js 16 · React 19 · WebGPU{commit ? ` · build ${commit}` : ""}
          </span>
        </div>
      </div>
    </footer>
  );
}

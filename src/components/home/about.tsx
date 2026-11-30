import Image from "next/image";
import { ArrowRight, DownloadSimple, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { Section, SectionHeading } from "@/components/ui/section";
import { profile, socialLinks, workflow } from "@/lib/data";
import { getImageSize } from "@/lib/server-image";

const PHOTO = "/profile.jpg";

export function About() {
  const photo = getImageSize(PHOTO);
  const linkedin = socialLinks.find((link) => link.slug === "linkedin")?.href;
  const last = profile.about.length - 1;

  return (
    <Section id="sobre" label="Sobre">
      <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <figure className="reveal mx-auto w-full max-w-sm lg:sticky lg:top-28">
          <div className="relative">
            {/* Cantoneiras de "enquadramento", no clima da grade técnica. */}
            <span aria-hidden="true" className="absolute -left-2 -top-2 z-10 size-5 border-l border-t border-accent" />
            <span aria-hidden="true" className="absolute -bottom-2 -right-2 z-10 size-5 border-b border-r border-accent" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface-2">
              {photo ? (
                <Image
                  src={PHOTO}
                  alt={`Foto de ${profile.shortName}`}
                  fill
                  sizes="(min-width: 1024px) 24rem, 90vw"
                  className="object-cover"
                />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-8xl font-semibold text-fg/10">{profile.firstName.charAt(0)}</span>
              )}
            </div>
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 font-mono text-xs text-muted">
            <span>{profile.shortName}</span>
            <span>{profile.city}</span>
          </figcaption>
        </figure>

        <div>
          <SectionHeading label="Sobre" title={`Prazer, ${profile.firstName}.`} />
          <div className="reveal mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {profile.about.map((paragraph, index) => (
              <p key={index} className={index === last ? "font-medium text-fg" : ""}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="reveal mt-14">
            <h3 className="eyebrow">Como eu trabalho</h3>
            <ol className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {workflow.map((step, index) => (
                <li key={step.title} className="bg-surface p-5">
                  <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</p>
                  <p className="mt-2 font-semibold text-fg">{step.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="reveal mt-10 flex flex-wrap items-center gap-3">
            <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn-primary">
              <DownloadSimple size={16} weight="bold" />
              Baixar currículo
            </a>
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <LinkedinLogo size={17} weight="fill" />
                LinkedIn
              </a>
            )}
            <a href="#contato" className="group inline-flex items-center gap-1.5 px-2 text-sm font-medium text-muted transition-colors hover:text-fg">
              Falar comigo
              <ArrowRight size={14} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

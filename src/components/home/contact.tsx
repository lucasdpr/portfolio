import type { ReactNode } from "react";
import { ArrowUpRight, Copy, DownloadSimple, EnvelopeSimple, LinkedinLogo, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { BrandIcon } from "@/components/ui/brand-icon";
import { CopyButton } from "@/components/ui/copy-button";
import { LocalTime } from "@/components/ui/local-time";
import { Section, SectionHeading } from "@/components/ui/section";
import { gmailComposeUrl } from "@/lib/contact-links";
import { profile, socialLinks } from "@/lib/data";

const pretty = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Row({ icon, title, detail, children }: { icon: ReactNode; title: string; detail: string; children: ReactNode }) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:p-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-fg">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-fg">{title}</span>
        <span className="block truncate font-mono text-xs text-muted">{detail}</span>
      </span>
      <span className="flex items-center gap-2">{children}</span>
    </li>
  );
}

const action = "btn btn-ghost !h-9 !px-3 text-[0.82rem]";

export function Contact() {
  const linkedin = socialLinks.find((link) => link.slug === "linkedin")?.href;
  const github = socialLinks.find((link) => link.slug === "github")?.href;
  const whatsapp = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Olá, ${profile.firstName}! Vi seu portfólio e quero conversar.`)}`;

  return (
    <Section id="contato" label="Contato">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <SectionHeading label="Contato" title="Vamos conversar?">
            Tem uma vaga, um projeto em mente ou quer trocar uma ideia sobre tecnologia? Me manda uma mensagem.
          </SectionHeading>
          {profile.availableForWork && (
            <p className="reveal mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
              <span aria-hidden="true" className="pulse size-2 rounded-full bg-ok" />
              Disponível para vagas full stack · {profile.city} ·{" "}
              <span className="font-mono text-[0.8rem]">
                <LocalTime />
              </span>
            </p>
          )}
        </div>

        <ul data-spotlight className="spotlight reveal divide-y divide-line self-start rounded-2xl border border-line bg-surface">
          <Row icon={<EnvelopeSimple size={18} weight="bold" />} title="E-mail" detail={profile.email}>
            <CopyButton text={profile.email} message="E-mail copiado" label={`Copiar o e-mail ${profile.email}`} className={action}>
              <Copy size={15} weight="bold" />
              Copiar
            </CopyButton>
            <a href={gmailComposeUrl(profile.email)} target="_blank" rel="noreferrer" className={action} aria-label="Escrever pelo Gmail">
              Gmail <ArrowUpRight size={13} weight="bold" />
            </a>
          </Row>
          <Row icon={<WhatsappLogo size={18} weight="bold" />} title="WhatsApp" detail="Mensagem direta">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-accent !h-9 !px-3 text-[0.82rem]">
              Chamar <ArrowUpRight size={13} weight="bold" />
            </a>
          </Row>
          {linkedin && (
            <Row icon={<LinkedinLogo size={18} weight="fill" />} title="LinkedIn" detail={pretty(linkedin)}>
              <a href={linkedin} target="_blank" rel="noreferrer" className={action} aria-label="Abrir o LinkedIn">
                Abrir <ArrowUpRight size={13} weight="bold" />
              </a>
            </Row>
          )}
          {github && (
            <Row icon={<BrandIcon slug="github" size={17} />} title="GitHub" detail={pretty(github)}>
              <a href={github} target="_blank" rel="noreferrer" className={action} aria-label="Abrir o GitHub">
                Abrir <ArrowUpRight size={13} weight="bold" />
              </a>
            </Row>
          )}
          <Row icon={<DownloadSimple size={18} weight="bold" />} title="Currículo" detail="PDF · 1 página">
            <a href={profile.resumeUrl} download={profile.resumeFileName} className={action}>
              Baixar
            </a>
          </Row>
        </ul>
      </div>
    </Section>
  );
}

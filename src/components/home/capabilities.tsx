import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CheckCircle, ClockCountdown, DiscordLogo, Robot, WhatsappLogo, WifiHigh, WifiSlash } from "@phosphor-icons/react/dist/ssr";
import { Section, SectionHeading } from "@/components/ui/section";
import { capabilities, projects, type CapabilityDemo } from "@/lib/data";
import { projectHref } from "@/lib/navigation";

/*
 * Ilustrações vivas de cada habilidade. Tudo em CSS (globals.css): nenhum
 * JavaScript roda aqui e, com "reduzir movimento", cada uma mostra o estado final.
 */

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const bars: [number, number][] = [
  [0.42, 0.62], [0.68, 0.46], [0.51, 0.78], [0.8, 0.6], [0.6, 0.9], [0.92, 0.7],
  [0.71, 0.84], [0.58, 0.66], [0.86, 0.6], [0.64, 0.92], [0.77, 0.68], [0.95, 0.8],
];

function DashboardDemo() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Ordens", value: "641", tone: "text-fg" },
          { label: "No prazo", value: "87%", tone: "text-ok" },
          { label: "Alertas", value: "12", tone: "text-warn" },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-lg border border-line bg-surface px-2.5 py-2">
            <p className="font-mono text-[0.6rem] uppercase tracking-wider text-subtle">{kpi.label}</p>
            <p className={`font-mono text-base font-semibold ${kpi.tone}`}>{kpi.value}</p>
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 items-end gap-1.5 rounded-lg border border-line bg-surface p-3">
        {bars.map(([from, to], i) => (
          <span
            key={i}
            className="demo-bar h-full flex-1 rounded-t-[3px] bg-gradient-to-t from-accent/40 to-accent"
            style={v({ "--from": from, "--to": to, "--i": i })}
          />
        ))}
      </div>
    </div>
  );
}

function OfflineDemo() {
  const rows = ["Medição #128", "Medição #129", "Medição #130"];
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2">
        <span className="font-mono text-[0.62rem] uppercase tracking-wider text-subtle">Conexão</span>
        <span className="relative grid text-xs font-medium">
          <span className="net-off col-start-1 row-start-1 flex items-center gap-1.5 rounded-full bg-warn/15 px-2 py-0.5 text-warn">
            <WifiSlash size={13} weight="bold" /> Sem sinal
          </span>
          <span className="net-on col-start-1 row-start-1 flex items-center gap-1.5 rounded-full bg-ok/15 px-2 py-0.5 text-ok">
            <WifiHigh size={13} weight="bold" /> Online
          </span>
        </span>
      </div>
      {rows.map((row, i) => (
        <div key={row} className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-[0.8rem]">
          <span className="text-fg">{row}</span>
          {i === 0 ? (
            <span className="flex items-center gap-1 text-xs text-ok">
              <CheckCircle size={13} weight="fill" /> Sincronizado
            </span>
          ) : (
            <span className="grid text-xs" style={v({ "--i": i })}>
              <span className="net-off col-start-1 row-start-1 flex items-center gap-1 text-warn">
                <ClockCountdown size={13} weight="bold" /> Na fila
              </span>
              <span className="net-on col-start-1 row-start-1 flex items-center gap-1 text-ok">
                <CheckCircle size={13} weight="fill" /> Sincronizado
              </span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function AssistantDemo() {
  return (
    <div className="flex h-full flex-col rounded-lg border border-line bg-surface p-3">
      <div className="flex items-center gap-2 border-b border-line pb-2.5">
        <span className="flex size-6 items-center justify-center rounded-md bg-accent text-accent-fg">
          <Robot size={13} weight="bold" />
        </span>
        <span className="text-xs font-medium text-fg">Assistente</span>
        <span className="ml-auto font-mono text-[0.6rem] text-subtle">consulta o banco</span>
      </div>
      <div className="relative mt-3 flex flex-1 flex-col gap-2 text-[0.78rem] leading-snug">
        <p className="chat-q ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-accent px-3 py-2 text-accent-fg">
          Quais pedidos estão atrasados com o fornecedor?
        </p>
        <span className="chat-typing absolute left-0 top-[3.6rem] flex gap-1 rounded-xl rounded-bl-sm bg-surface-2 px-3 py-2.5" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-muted" />
          <span className="size-1.5 rounded-full bg-muted" />
          <span className="size-1.5 rounded-full bg-muted" />
        </span>
        <p className="chat-a max-w-[90%] rounded-xl rounded-bl-sm bg-surface-2 px-3 py-2 text-fg">
          Encontrei 3 pedidos vencidos. O mais antigo está há 12 dias sem retorno, já marquei para cobrança.
        </p>
      </div>
    </div>
  );
}

function IntegrationsDemo() {
  return (
    <div className="flex h-full flex-col rounded-lg border border-line bg-surface p-3">
      <div className="flex items-center gap-2 border-b border-line pb-2.5">
        <span className="flex size-6 items-center justify-center rounded-md bg-[#5865f2] text-white">
          <DiscordLogo size={14} weight="fill" />
        </span>
        <span className="text-xs font-medium text-fg"># aniversários</span>
        <span className="ml-auto font-mono text-[0.6rem] text-subtle">assinatura Ed25519 ✓</span>
      </div>
      <div className="relative mt-3 flex flex-1 flex-col gap-2 text-[0.78rem] leading-snug">
        <p className="chat-q w-fit rounded-xl rounded-bl-sm bg-surface-2 px-3 py-2 font-mono text-fg">
          /aniversario <span className="text-accent">dia:</span> 15 <span className="text-accent">mês:</span> 03
        </p>
        <span className="chat-typing absolute left-0 top-[3.1rem] flex gap-1 rounded-xl rounded-bl-sm bg-surface-2 px-3 py-2.5" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-muted" />
          <span className="size-1.5 rounded-full bg-muted" />
          <span className="size-1.5 rounded-full bg-muted" />
        </span>
        <p className="chat-a flex w-fit max-w-[92%] items-start gap-2 rounded-xl rounded-bl-sm border border-line bg-bg px-3 py-2 text-fg">
          <Robot size={14} weight="bold" className="mt-0.5 shrink-0 text-accent" />
          <span>Aniversário salvo: 15/03. No dia, o parabéns sai sozinho. <span className="text-subtle">· só você vê</span></span>
        </p>
      </div>
    </div>
  );
}

function SitesDemo() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="relative h-[11.5rem] w-[6.2rem] overflow-hidden rounded-[1.1rem] border-[3px] border-line-strong bg-bg">
        <span aria-hidden="true" className="absolute left-1/2 top-1 z-10 h-1 w-7 -translate-x-1/2 rounded-full bg-line-strong" />
        <div className="phone-scroll space-y-1.5 p-1.5 pt-3.5">
          {[0, 1].map((copy) => (
            <div key={copy} className="space-y-1.5">
              <div className="h-14 rounded-md bg-gradient-to-br from-accent/70 to-accent/20" />
              <div className="h-1.5 w-3/4 rounded-full bg-line-strong" />
              <div className="h-1.5 w-1/2 rounded-full bg-line" />
              <div className="grid grid-cols-2 gap-1">
                <div className="h-9 rounded bg-surface-2" />
                <div className="h-9 rounded bg-surface-2" />
                <div className="h-9 rounded bg-surface-2" />
                <div className="h-9 rounded bg-surface-2" />
              </div>
              <div className="h-1.5 w-2/3 rounded-full bg-line" />
            </div>
          ))}
        </div>
        <span className="pulse absolute bottom-2 right-2 flex size-6 items-center justify-center rounded-full bg-[#25d366] text-white">
          <WhatsappLogo size={13} weight="fill" className="relative" />
        </span>
      </div>
    </div>
  );
}

const demos: Record<CapabilityDemo, () => ReactNode> = {
  dashboard: DashboardDemo,
  offline: OfflineDemo,
  assistant: AssistantDemo,
  integrations: IntegrationsDemo,
  sites: SitesDemo,
};

export function Capabilities() {
  const titleBySlug = new Map(projects.map((project) => [project.slug, project.title]));

  return (
    <Section id="habilidades" label="Habilidades">
      <SectionHeading label="Habilidades" title="O que eu sei fazer.">
        Cada habilidade abaixo está aplicada num projeto real deste portfólio.
      </SectionHeading>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {capabilities.map((capability, index) => {
          const Demo = demos[capability.demo];
          const wide = capabilities.length % 2 === 1 && index === capabilities.length - 1;
          return (
            <article
              key={capability.demo}
              data-spotlight
              className={`spotlight reveal flex flex-col overflow-hidden rounded-2xl border border-line bg-surface ${wide ? "md:col-span-2 md:flex-row" : ""}`}
            >
              <div
                aria-hidden="true"
                className={`relative h-56 border-b border-line bg-bg/60 p-4 sm:p-5 ${wide ? "md:h-auto md:min-h-64 md:w-1/2 md:border-b-0 md:border-r" : ""}`}
              >
                <span className="absolute right-3 top-2.5 font-mono text-[0.58rem] uppercase tracking-wider text-subtle">ilustração</span>
                <Demo />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold tracking-tight text-fg">{capability.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{capability.description}</p>
                <div className="mt-auto pt-6">
                  <p className="eyebrow !text-[0.65rem]">Onde apliquei</p>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {capability.usedIn.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={projectHref(slug)}
                          transitionTypes={["nav-forward"]}
                          className="text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {titleBySlug.get(slug) ?? slug}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ul aria-label="Tecnologias" className="mt-4 flex flex-wrap gap-1.5">
                    {capability.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

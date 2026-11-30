import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { BrandIcon } from "@/components/ui/brand-icon";
import type { GithubStats } from "@/lib/github";

// Cores das linguagens como o próprio GitHub mostra (linguist).
const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#663399",
  Java: "#b07219",
  EJS: "#a91e50",
  Shell: "#89e051",
  "Jupyter Notebook": "#DA5B0B",
  PHP: "#4F5D95",
  "C#": "#178600",
};

/** Números reais do GitHub (buscados e cacheados em lib/github.ts). */
export function GithubCard({ stats }: { stats: GithubStats }) {
  return (
    <div className="reveal rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow flex items-center gap-2">
          <span aria-hidden="true" className="pulse size-1.5 rounded-full bg-ok" />
          GitHub ao vivo
        </p>
        <BrandIcon slug="github" size={18} className="text-muted" />
      </div>

      <div className="mt-5 flex items-center gap-3">
        {stats.avatarUrl && (
          <Image src={stats.avatarUrl} alt="" width={44} height={44} className="size-11 rounded-full border border-line" />
        )}
        <div>
          <p className="font-mono text-sm font-medium text-fg">@{stats.username}</p>
          <p className="text-xs text-muted">No GitHub desde {stats.memberSince}</p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
        {[
          { label: "Repositórios", value: stats.publicRepos },
          { label: "Estrelas", value: stats.totalStars },
          { label: "Seguidores", value: stats.followers },
        ].map((item) => (
          <div key={item.label} className="flex flex-col bg-surface px-3 py-3">
            <dt className="text-[0.7rem] text-muted">{item.label}</dt>
            <dd className="order-first font-mono text-xl font-semibold text-fg">{item.value}</dd>
          </div>
        ))}
      </dl>

      {stats.languages.length > 0 && (
        <div className="mt-6">
          <p className="text-xs text-muted">Linguagens nos repositórios</p>
          <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
            {stats.languages.map((language) => (
              <span
                key={language.name}
                style={{ width: `${language.percent}%`, background: LANGUAGE_COLORS[language.name] ?? "var(--subtle)" }}
              />
            ))}
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
            {stats.languages.map((language) => (
              <li key={language.name} className="flex items-center gap-1.5 font-mono text-[0.7rem] text-muted">
                <span aria-hidden="true" className="size-2 rounded-full" style={{ background: LANGUAGE_COLORS[language.name] ?? "var(--subtle)" }} />
                {language.name} {language.percent}%
              </li>
            ))}
          </ul>
        </div>
      )}

      <a
        href={`https://github.com/${stats.username}`}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
      >
        Ver perfil completo <ArrowUpRight size={14} weight="bold" />
      </a>
    </div>
  );
}

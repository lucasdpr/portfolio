import { BrandIcon } from "@/components/ui/brand-icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { skillCategories, socialLinks } from "@/lib/data";
import { getGithubStats, githubUsername } from "@/lib/github";
import { GithubCard } from "./github-card";

/** Linhas da tabela por box-shadow: células vazias no fim da grade ficam lisas. */
const cellLines = "shadow-[1px_0_0_0_var(--line),0_1px_0_0_var(--line)]";

export async function Stack() {
  // Se a API do GitHub falhar, a coluna do card nem é reservada.
  const username = githubUsername(socialLinks.find((link) => link.slug === "github")?.href);
  const stats = username ? await getGithubStats(username) : null;

  return (
    <Section id="stack" label="Stack">
      <SectionHeading label="Stack" title="Ferramentas que uso hoje.">
        Um retrato honesto do que uso hoje, não uma lista de tudo que já toquei uma vez.
      </SectionHeading>

      <div className={`mt-14 grid gap-10 lg:gap-8 ${stats ? "lg:grid-cols-[minmax(0,1fr)_20rem]" : ""}`}>
        <div className="space-y-10">
          {skillCategories.map((category) => (
            <div key={category.title} className="reveal">
              <h3 className="eyebrow">{category.title}</h3>
              <ul
                className={`mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-3 ${
                  stats ? "xl:grid-cols-4" : "lg:grid-cols-5"
                }`}
              >
                {category.items.map((item) => (
                  <li key={item.name} className={`group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-surface-2 ${cellLines}`}>
                    {item.slug ? (
                      <BrandIcon slug={item.slug} size={18} sprite className="text-muted transition-colors duration-300 group-hover:text-(--brand)" />
                    ) : (
                      <span aria-hidden="true" className="flex size-[18px] items-center justify-center font-mono text-xs text-subtle">
                        ◇
                      </span>
                    )}
                    <span className="truncate text-sm text-fg">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {stats && (
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <GithubCard stats={stats} />
          </aside>
        )}
      </div>
    </Section>
  );
}

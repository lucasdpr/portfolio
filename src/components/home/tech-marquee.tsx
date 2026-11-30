import { brandIconHtml, escapeHtml, slugForTag } from "@/components/ui/brand-icon";
import { projects, skillCategories } from "@/lib/data";

/** Tecnologias com logo: as da stack e as que aparecem nos projetos, sem repetir. */
export function technologies() {
  const seen = new Map<string, string>();
  for (const item of skillCategories.flatMap((category) => category.items)) {
    if (item.slug && !seen.has(item.slug)) seen.set(item.slug, item.name);
  }
  for (const tag of projects.flatMap((project) => project.tags)) {
    const slug = slugForTag(tag);
    if (slug && !seen.has(slug)) seen.set(slug, tag);
  }
  return [...seen.entries()].map(([slug, name]) => ({ slug, name }));
}

/**
 * Faixa de logos coloridos andando em duas direções, logo abaixo do topo.
 * Decorativa (a stack completa está na seção Stack): leitor de tela pula.
 * Pausa com o mouse em cima e fica parada com "reduzir movimento".
 *
 * Sai como HTML pronto: são ~200 elementos que o React não precisa
 * percorrer na hidratação. Os desenhos dos logos vêm do <BrandSprite> da
 * página, e o navegador só desenha a faixa quando ela chega perto da tela
 * (content-visibility; 4rem é a altura real das duas linhas).
 */
export function TechMarquee() {
  const items = technologies();
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  const html = rows
    .map(
      (row, index) =>
        `<div class="marquee-track${index === 1 ? " is-reverse" : ""}">` +
        [...row, ...row]
          .map(
            (item) =>
              `<span class="flex items-center gap-2.5 whitespace-nowrap font-mono text-sm text-muted">${brandIconHtml(item.slug, { size: 22, className: "text-(--brand)" })}${escapeHtml(item.name)}</span>`,
          )
          .join("") +
        "</div>",
    )
    .join("");

  return (
    <div
      aria-hidden="true"
      className="marquee space-y-5 overflow-hidden border-t border-line py-8 [contain-intrinsic-size:auto_4rem] [content-visibility:auto]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

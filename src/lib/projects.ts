import { cache } from "react";
import { projects, type Project } from "./data";
import { getImageSize, publicFileExists } from "./server-image";

/** Uma imagem local com as dimensões reais (lidas do arquivo no build). */
export type SizedImage = { src: string; width: number; height: number };

/** Projeto com as imagens já conferidas no servidor. */
export type ResolvedProject = Project & {
  /** Posição na lista (começa em 0) — define o número "01", "02"... */
  index: number;
  cover: SizedImage | null;
  /** Print da página inteira, quando ele é mais alto que a janela. */
  fullPage: SizedImage | null;
  /** Outras telas existentes. */
  screens: SizedImage[];
};

function sized(src: string | undefined): SizedImage | null {
  if (!publicFileExists(src)) return null;
  const size = getImageSize(src);
  return size ? { src, ...size } : null;
}

/**
 * Só servidor: lê os arquivos de imagem de `public/`. `cache()` do React
 * evita ler de novo na mesma renderização (home e páginas usam várias vezes).
 */
export const getProjects = cache((): ResolvedProject[] =>
  projects.map((project, index) => {
    const fullPage = sized(project.showcase);
    return {
      ...project,
      index,
      cover: sized(project.screenshot),
      // Só vale a pena "rolar" o print se ele for bem mais alto que 16:10.
      fullPage: fullPage && fullPage.height / fullPage.width > 1.2 ? fullPage : null,
      screens: (project.gallery ?? []).map(sized).filter((image): image is SizedImage => image !== null),
    };
  }),
);

export function getProject(slug: string) {
  return getProjects().find((project) => project.slug === slug) ?? null;
}

/** Anterior e próximo, em círculo (o último leva ao primeiro). */
export function getAdjacentProjects(slug: string) {
  const all = getProjects();
  const index = all.findIndex((project) => project.slug === slug);
  return {
    previous: all[(index - 1 + all.length) % all.length],
    next: all[(index + 1) % all.length],
  };
}

/** "Sistema" / "Site", para rótulos. */
export function categoryLabel(project: Pick<Project, "category">) {
  return project.category === "sistema" ? "Sistema" : "Site";
}

/** Endereço sem "https://" e sem barra final, para mostrar na barra da janela. */
export function displayUrl(project: Pick<Project, "liveUrl" | "repoUrl" | "slug">) {
  const url = project.liveUrl ?? project.repoUrl;
  if (!url) return `${project.slug} · sistema interno`;
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

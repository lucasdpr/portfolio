import {
  siCss,
  siDiscorddotjs,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGithubactions,
  siGithubpages,
  siHtml5,
  siInstagram,
  siJavascript,
  siMysql,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPandas,
  siPostgresql,
  siPwa,
  siPython,
  siReact,
  siRender,
  siSqlalchemy,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siWebgpu,
  siWhatsapp,
  siZod,
  type SimpleIcon,
} from "simple-icons";

/**
 * Logos de tecnologia desenhados como SVG no próprio HTML (pacote
 * simple-icons), sem depender de CDN externo: não quebram em rede
 * corporativa ou com bloqueador, não fazem requisições extras e seguem a
 * cor do tema. Use em Server Components (o SVG vai pronto no HTML).
 *
 * Para um ícone novo: importe `si<Nome>` acima e registre o slug aqui.
 */
const ICONS: Record<string, SimpleIcon> = {
  css: siCss,
  discorddotjs: siDiscorddotjs,
  docker: siDocker,
  express: siExpress,
  fastapi: siFastapi,
  git: siGit,
  github: siGithub,
  githubactions: siGithubactions,
  githubpages: siGithubpages,
  html5: siHtml5,
  instagram: siInstagram,
  javascript: siJavascript,
  mysql: siMysql,
  neon: siNeon,
  nextdotjs: siNextdotjs,
  nodedotjs: siNodedotjs,
  openjdk: siOpenjdk,
  pandas: siPandas,
  postgresql: siPostgresql,
  pwa: siPwa,
  python: siPython,
  react: siReact,
  render: siRender,
  sqlalchemy: siSqlalchemy,
  sqlite: siSqlite,
  supabase: siSupabase,
  tailwindcss: siTailwindcss,
  threedotjs: siThreedotjs,
  typescript: siTypescript,
  vercel: siVercel,
  vite: siVite,
  webgpu: siWebgpu,
  whatsapp: siWhatsapp,
  zod: siZod,
};

/** Nome da tecnologia (como aparece nas tags dos projetos) → slug do ícone. */
const TAG_TO_SLUG: Record<string, string> = {
  "CSS3": "css",
  "discord.js": "discorddotjs",
  "Docker": "docker",
  "Express": "express",
  "FastAPI": "fastapi",
  "GitHub Actions": "githubactions",
  "GitHub Pages": "githubpages",
  "HTML5": "html5",
  "JavaScript": "javascript",
  "Neon": "neon",
  "Next.js": "nextdotjs",
  "Node.js": "nodedotjs",
  "Pandas": "pandas",
  "PostgreSQL": "postgresql",
  "PWA": "pwa",
  "Python": "python",
  "React": "react",
  "Render": "render",
  "SQLAlchemy": "sqlalchemy",
  "SQLite": "sqlite",
  "Supabase": "supabase",
  "Tailwind CSS": "tailwindcss",
  "Three.js": "threedotjs",
  "TypeScript": "typescript",
  "Vercel": "vercel",
  "Zod": "zod",
};

export function slugForTag(tag: string) {
  return TAG_TO_SLUG[tag];
}

/** Cor da marca para o hover — marcas pretas (Next.js, Vercel...) usam a cor do texto. */
function hoverColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.12 ? "var(--fg)" : `#${hex}`;
}

type BrandIconProps = {
  slug: string;
  size?: number;
  className?: string;
  /** Texto para leitor de tela. Sem ele, o ícone é decorativo. */
  title?: string;
};

export function BrandIcon({ slug, size = 20, className = "", title }: BrandIconProps) {
  const icon = ICONS[slug];
  if (!icon) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={`shrink-0 ${className}`}
      style={{ ["--brand" as string]: hoverColor(icon.hex) }}
    >
      <path d={icon.path} />
    </svg>
  );
}

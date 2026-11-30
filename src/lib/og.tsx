import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Peças compartilhadas das imagens de prévia de link (Open Graph), geradas
 * no build com `next/og`. Leitura síncrona de arquivo de propósito: com
 * Cache Components, isso não conta como dado "dinâmico" e a imagem continua
 * estática.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const asset = (file: string) => readFileSync(join(process.cwd(), "assets/og", file));

export function ogFonts() {
  return [
    { name: "Geist", data: asset("geist-sans-latin-400-normal.woff"), style: "normal" as const, weight: 400 as const },
    { name: "Geist", data: asset("geist-sans-latin-600-normal.woff"), style: "normal" as const, weight: 600 as const },
    { name: "Geist Mono", data: asset("geist-mono-latin-500-normal.woff"), style: "normal" as const, weight: 500 as const },
  ];
}

/** Arquivo de `public/` como data URI (JPEG/PNG). */
export function publicDataUri(publicPath: string) {
  const data = readFileSync(join(process.cwd(), "public", publicPath));
  const type = publicPath.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${data.toString("base64")}`;
}

/** O mesmo "chão" de pontos do topo do site, desenhado em SVG. */
export function dotFloorSvg(width: number, height: number, horizon: number, color = "#ededee", accent = "#3ccfe6") {
  const focal = 520;
  const camH = 1;
  const circles: string[] = [];
  for (let zi = 1; zi <= 46; zi++) {
    const z = 0.9 + zi * 0.32;
    for (let xi = -60; xi <= 60; xi++) {
      const x = xi * 0.3;
      const sx = width / 2 + (x / z) * focal;
      const sy = horizon + (camH / z) * focal * 0.62;
      if (sx < -10 || sx > width + 10 || sy > height + 10) continue;
      const r = Math.max(0.5, 3.2 / z);
      const wave = 0.5 + 0.5 * Math.sin(x * 0.9 + z * 0.6);
      const opacity = Math.max(0, Math.min(1, (1 - zi / 46) * (0.25 + 0.75 * wave)));
      const fill = wave > 0.82 && zi < 26 ? accent : color;
      circles.push(`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${r.toFixed(2)}" fill="${fill}" fill-opacity="${(opacity * 0.85).toFixed(2)}"/>`);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${circles.join("")}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** Monograma do site (mesmo de components/layout/logo.tsx), para usar como <img>. */
export function logoDataUri(fg = "#ededee", bg = "#0a0a0b", accent = "#3ccfe6") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${fg}"/><path d="M11.5 8.5v15h9.5" fill="none" stroke="${bg}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22.5" cy="10" r="2.6" fill="${accent}"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export function OgWindow({ src, width, height, accent }: { src: string; width: number; height: number; accent?: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width,
        height,
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.14)",
        background: "#0c0d0f",
        boxShadow: `0 40px 90px ${accent ? `${accent}40` : "rgba(0,0,0,0.6)"}`,
      }}
    >
      <div style={{ display: "flex", gap: 7, padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(255,255,255,0.16)" }} />
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/og só aceita <img> */}
      <img src={src} width={width} height={height - 35} style={{ objectFit: "cover", objectPosition: "left top" }} alt="" />
    </div>
  );
}

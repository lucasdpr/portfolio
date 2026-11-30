import { ImageResponse } from "next/og";
import { profile, projects } from "@/lib/data";
import { logoDataUri, OG_SIZE, OgWindow, ogFonts, publicDataUri } from "@/lib/og";
import { categoryLabel, getProject } from "@/lib/projects";

/** Prévia de link de cada projeto: print, título e a frase de destaque. */
export const alt = `Projeto de ${profile.shortName}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const accent = project?.accent ?? "#3ccfe6";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#0a0a0b", fontFamily: "Geist", color: "#ededee" }}>
        <div style={{ position: "absolute", right: -200, top: -160, width: 760, height: 760, borderRadius: 999, background: `radial-gradient(circle, ${accent}38, transparent 65%)` }} />

        {project?.cover && (
          <div style={{ position: "absolute", left: 640, top: 120, display: "flex" }}>
            <OgWindow src={publicDataUri(project.cover.src)} width={640} height={400} accent={accent} />
          </div>
        )}

        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 0 56px 72px", width: 600 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 600 }}>
            <img src={logoDataUri()} width={34} height={34} alt="" />
            {profile.shortName}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", gap: 12, fontFamily: "Geist Mono", fontSize: 18, color: "#9b9da3", letterSpacing: 2, textTransform: "uppercase" }}>
              <span style={{ color: accent }}>{project ? categoryLabel(project) : "Projeto"}</span>
              {project && <span>· {project.year}</span>}
            </div>
            <div style={{ display: "flex", marginTop: 16, fontSize: project && project.title.length > 14 ? 60 : 80, fontWeight: 600, lineHeight: 1, letterSpacing: -3 }}>
              {project?.title ?? profile.shortName}
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 27, lineHeight: 1.35, color: "#b7b9be" }}>{project?.headline ?? profile.role}</div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(project?.tags ?? []).slice(0, 5).map((tag) => (
              <div
                key={tag}
                style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 16, padding: "5px 11px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.14)", color: "#d6d7da" }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: ogFonts() },
  );
}

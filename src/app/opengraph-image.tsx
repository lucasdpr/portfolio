import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
import { dotFloorSvg, logoDataUri, OG_SIZE, OgWindow, ogFonts, publicDataUri } from "@/lib/og";

/** Prévia quando o link do portfólio é compartilhado (LinkedIn, WhatsApp, e-mail...). */
export const alt = `${profile.shortName} · ${profile.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage() {
  const { width, height } = OG_SIZE;
  const horizon = 468;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#0a0a0b", fontFamily: "Geist", color: "#ededee" }}>
        <img src={dotFloorSvg(width, height, horizon)} width={width} height={height} style={{ position: "absolute", left: 0, top: 0 }} alt="" />
        <div style={{ position: "absolute", left: 0, right: 0, top: horizon, height: 1, background: "linear-gradient(90deg, transparent, rgba(60,207,230,0.8), transparent)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: horizon - 60, height: 120, background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(60,207,230,0.18), transparent)" }} />

        <div style={{ position: "absolute", left: 742, top: 92, display: "flex", transform: "rotate(-3deg)" }}>
          <OgWindow src={publicDataUri("/projetos/oms-painel.jpg")} width={560} height={350} />
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 0 56px 72px", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 600 }}>
            <img src={logoDataUri()} width={38} height={38} alt="" />
            {profile.shortName}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 19, color: "#9b9da3", letterSpacing: 2, textTransform: "uppercase" }}>
              {profile.role}
            </div>
            <div style={{ display: "flex", marginTop: 18, fontSize: 60, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2.6 }}>{profile.headline}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 30 }}>
              {profile.mainStack.map((tech) => (
                <div
                  key={tech}
                  style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 18, padding: "6px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.14)", background: "rgba(15,16,17,0.9)", color: "#d6d7da" }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 21, color: "#9b9da3" }}>
            <div style={{ width: 11, height: 11, borderRadius: 999, background: "#4ade80" }} />
            Disponível para vagas full stack · {profile.city}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: ogFonts() },
  );
}

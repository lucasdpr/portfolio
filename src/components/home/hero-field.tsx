"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { siWebgpu } from "simple-icons";
import { createWebGL2Renderer, createWebGPURenderer, type FieldRenderer, type RendererKind } from "./field-renderer";

/* ---------- Qual renderizador está ativo (para o selo no topo) ---------- */

let activeKind: RendererKind | null = null;
const listeners = new Set<() => void>();

function publishKind(kind: RendererKind | null) {
  activeKind = kind;
  listeners.forEach((listener) => listener());
}

function subscribeKind(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/* ---------- Cores por tema (as mesmas de --accent e --fg em globals.css) ---------- */

const PALETTES = {
  dark: { accent: [0.235, 0.812, 0.902, 1] as [number, number, number, number], ink: [0.93, 0.93, 0.94, 0.9] as [number, number, number, number] },
  light: { accent: [0.039, 0.498, 0.6, 0.7] as [number, number, number, number], ink: [0.043, 0.047, 0.055, 1] as [number, number, number, number] },
};

const MAX_DPR = 1.5;
/** Abaixo disso a resolução não cai mais; se ainda estiver lento, a animação para. */
const MIN_DPR = 0.6;

/** Horizonte mais baixo em tela em pé (celular), para não ficar atrás do texto. */
const horizonFor = (width: number, height: number) => (width / height < 0.85 ? -0.24 : -0.06);

/**
 * Fundo do topo: um campo de pontos em perspectiva desenhado na GPU.
 * Tenta WebGPU; sem ele, WebGL2; sem nenhum dos dois, fica a versão em CSS
 * (que também aparece enquanto o shader carrega). Para de desenhar fora da
 * tela e com a aba escondida, baixa a resolução se a GPU não acompanhar e,
 * com "reduzir movimento", mostra um quadro parado.
 *
 * Para testar o plano B: abra a página com ?render=webgl.
 */
export function HeroField() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  // WebGPU caiu no meio do caminho (driver reiniciou, por exemplo): troca o
  // canvas por um novo e segue em WebGL2.
  const [gpuLost, setGpuLost] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Celular/tablet: resolução 1x e 30 quadros por segundo bastam para ondas lentas.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const frameInterval = coarse ? 1 / 30 : 0;
    const forceWebGL = gpuLost || new URLSearchParams(window.location.search).get("render") === "webgl";
    const state = {
      dpr: Math.min(window.devicePixelRatio || 1, coarse ? 1 : MAX_DPR),
      width: 0,
      height: 0,
      time: 0,
      last: 0,
      mouse: [-1e4, -1e4] as [number, number],
      strength: 0,
      target: 0,
      scroll: 0,
      inView: true,
      frames: 0,
      slowFrames: 0,
      sinceDraw: 0,
      // GPU que não acompanha nem na menor resolução: fica o último quadro.
      tooSlow: false,
    };
    let renderer: FieldRenderer | null = null;
    let disposed = false;
    let running = false;
    let raf = 0;
    let palette = currentPalette();

    function currentPalette() {
      return document.documentElement.classList.contains("dark") ? PALETTES.dark : PALETTES.light;
    }

    function draw() {
      renderer?.render({
        mouse: state.mouse,
        time: state.time,
        mouseStrength: state.strength,
        scroll: state.scroll,
        horizon: horizonFor(state.width, state.height),
        accent: palette.accent,
        ink: palette.ink,
      });
    }

    function resize() {
      if (!renderer || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      state.width = Math.max(1, Math.round(rect.width * state.dpr));
      state.height = Math.max(1, Math.round(rect.height * state.dpr));
      renderer.resize(state.width, state.height);
      draw();
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60;
      state.last = now;
      state.time += dt;
      state.strength += (state.target - state.strength) * (1 - Math.exp(-dt * 5));
      state.sinceDraw += dt;
      if (state.sinceDraw + 0.001 < frameInterval) return;
      state.sinceDraw = 0;
      draw();

      // Resolução adaptativa: se metade dos quadros passar de 25 ms (ou do
      // dobro do intervalo no celular), desenha menos pixels; se nem assim
      // acompanhar, para de animar.
      state.frames += 1;
      if (dt > Math.max(1 / 40, frameInterval * 1.6)) state.slowFrames += 1;
      if (state.frames >= 60) {
        if (state.slowFrames > 30) {
          if (state.dpr > MIN_DPR) {
            state.dpr = Math.max(MIN_DPR, state.dpr * 0.75);
            resize();
          } else {
            state.tooSlow = true;
            update();
          }
        }
        state.frames = 0;
        state.slowFrames = 0;
      }
    }

    function update() {
      const shouldRun = renderer !== null && !renderer.software && !state.tooSlow && !motion.matches && state.inView && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        state.last = 0;
        state.scroll = Math.min(1, Math.max(0, window.scrollY / (wrap?.offsetHeight || 1)));
        raf = requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      if (!shouldRun) draw();
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch" || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      state.target = inside ? 1 : 0;
      state.mouse = [(event.clientX - rect.left) * state.dpr, (rect.bottom - event.clientY) * state.dpr];
    }

    function handlePointerLeave() {
      state.target = 0;
    }

    function handleScroll() {
      // Parado (reduzir movimento ou GPU por software): a rolagem não mexe no campo.
      if (!wrap || !running) return;
      state.scroll = Math.min(1, Math.max(0, window.scrollY / (wrap.offsetHeight || 1)));
    }

    function handleTheme() {
      palette = currentPalette();
      if (!running) draw();
    }

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      state.inView = entry.isIntersecting;
      update();
    });
    const themeObserver = new MutationObserver(handleTheme);

    resizeObserver.observe(wrap);
    intersectionObserver.observe(wrap);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);

    (async () => {
      let created = forceWebGL
        ? null
        : await createWebGPURenderer(canvas, () => {
            if (!disposed) setGpuLost(true);
          });
      if (!created && !disposed) created = createWebGL2Renderer(canvas);
      if (disposed) {
        created?.destroy();
        return;
      }
      if (!created) return; // fica o fundo em CSS
      renderer = created;
      // Quadro parado: "reduzir movimento" ou GPU emulada na CPU.
      if (motion.matches || created.software) state.time = 6;
      resize();
      setReady(true);
      publishKind(created.kind);
      update();
    })();

    return () => {
      disposed = true;
      running = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
      renderer?.destroy();
      renderer = null;
      publishKind(null);
    };
  }, [gpuLost]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className={`field-fallback transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`} />
      <canvas
        key={gpuLost ? "webgl" : "webgpu"}
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

/** Selo discreto dizendo qual API está desenhando o fundo. */
export function RendererBadge() {
  const kind = useSyncExternalStore(subscribeKind, () => activeKind, () => null);
  if (!kind) return null;
  const label = kind === "webgpu" ? "WebGPU" : "WebGL 2";
  return (
    <span
      title={kind === "webgpu" ? "Fundo desenhado na GPU com WebGPU (shader WGSL)" : "Fundo desenhado na GPU com WebGL 2 (o navegador não oferece WebGPU)"}
      className="enter inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted"
    >
      <svg viewBox="0 0 24 24" width={13} height={13} fill="currentColor" aria-hidden="true" className="text-accent">
        <path d={siWebgpu.path} />
      </svg>
      Renderizado em {label}
    </span>
  );
}

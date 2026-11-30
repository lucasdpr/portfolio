/// <reference types="@webgpu/types" />
import { GLSL_FRAGMENT, GLSL_VERTEX, UNIFORM_FLOATS, WGSL } from "./field-shaders";

export type RendererKind = "webgpu" | "webgl2";

export type FieldUniforms = {
  mouse: [number, number];
  time: number;
  mouseStrength: number;
  scroll: number;
  horizon: number;
  /** rgb + intensidade do brilho do horizonte */
  accent: [number, number, number, number];
  /** rgb + opacidade dos pontos */
  ink: [number, number, number, number];
};

export type FieldRenderer = {
  kind: RendererKind;
  /** GPU emulada na CPU (SwiftShader, llvmpipe...): melhor não animar. */
  software: boolean;
  resize(width: number, height: number): void;
  render(uniforms: FieldUniforms): void;
  destroy(): void;
};

const SOFTWARE_GPU = /swiftshader|llvmpipe|softpipe|software|basic render/i;

function pack(target: Float32Array, width: number, height: number, u: FieldUniforms) {
  target.set([width, height, u.mouse[0], u.mouse[1], u.time, u.mouseStrength, u.scroll, u.horizon, ...u.accent, ...u.ink]);
}

/**
 * WebGPU. Tudo que pode falhar (adaptador, dispositivo, compilação do
 * shader) acontece antes de pedir o contexto do canvas: se algo der errado,
 * o canvas continua livre para o WebGL2.
 */
export async function createWebGPURenderer(canvas: HTMLCanvasElement, onLost: () => void): Promise<FieldRenderer | null> {
  const gpu = typeof navigator !== "undefined" ? navigator.gpu : undefined;
  if (!gpu) return null;
  try {
    const adapter = await gpu.requestAdapter({ powerPreference: "low-power" });
    if (!adapter) return null;
    const adapterInfo = adapter.info as GPUAdapterInfo & { isFallbackAdapter?: boolean };
    const software = Boolean(adapterInfo?.isFallbackAdapter) || SOFTWARE_GPU.test(`${adapterInfo?.architecture} ${adapterInfo?.description}`);
    const device = await adapter.requestDevice();

    const shaderModule = device.createShaderModule({ code: WGSL });
    const info = await shaderModule.getCompilationInfo();
    if (info.messages.some((message) => message.type === "error")) {
      device.destroy();
      return null;
    }

    const format = gpu.getPreferredCanvasFormat();
    const pipeline = await device.createRenderPipelineAsync({
      layout: "auto",
      vertex: { module: shaderModule, entryPoint: "vs" },
      fragment: { module: shaderModule, entryPoint: "fs", targets: [{ format }] },
      primitive: { topology: "triangle-list" },
    });
    const buffer = device.createBuffer({ size: UNIFORM_FLOATS * 4, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    const bindGroup = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [{ binding: 0, resource: { buffer } }],
    });

    const context = canvas.getContext("webgpu");
    if (!context) {
      device.destroy();
      return null;
    }
    context.configure({ device, format, alphaMode: "premultiplied" });

    let alive = true;
    device.lost.then((info) => {
      alive = false;
      if (info.reason === "destroyed") return;
      console.warn(`WebGPU indisponível (${info.message || "dispositivo perdido"}); seguindo em WebGL 2.`);
      onLost();
    });

    const data = new Float32Array(UNIFORM_FLOATS);
    return {
      kind: "webgpu",
      software,
      resize(width, height) {
        canvas.width = width;
        canvas.height = height;
      },
      render(uniforms) {
        if (!alive || canvas.width === 0 || canvas.height === 0) return;
        pack(data, canvas.width, canvas.height, uniforms);
        device.queue.writeBuffer(buffer, 0, data);
        const encoder = device.createCommandEncoder();
        const pass = encoder.beginRenderPass({
          colorAttachments: [
            {
              view: context.getCurrentTexture().createView(),
              clearValue: { r: 0, g: 0, b: 0, a: 0 },
              loadOp: "clear",
              storeOp: "store",
            },
          ],
        });
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, bindGroup);
        pass.draw(3);
        pass.end();
        device.queue.submit([encoder.finish()]);
      },
      destroy() {
        alive = false;
        buffer.destroy();
        context.unconfigure();
        device.destroy();
      },
    };
  } catch {
    return null;
  }
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/** Plano B: o mesmo campo em WebGL2 (Firefox no Linux, aparelhos sem WebGPU). */
export function createWebGL2Renderer(canvas: HTMLCanvasElement): FieldRenderer | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, GLSL_VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, GLSL_FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const vao = gl.createVertexArray();
  const location = (name: string) => gl.getUniformLocation(program, name);
  const loc = {
    resolution: location("uResolution"),
    mouse: location("uMouse"),
    time: location("uTime"),
    mouseStrength: location("uMouseStrength"),
    scroll: location("uScroll"),
    horizon: location("uHorizon"),
    accent: location("uAccent"),
    ink: location("uInk"),
  };

  // Nome real da GPU (quando o navegador expõe) para reconhecer renderização por software.
  const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
  const gpuName = String(gl.getParameter(debugInfo ? debugInfo.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
  const software = SOFTWARE_GPU.test(gpuName);

  let alive = true;
  const handleLost = (event: Event) => {
    event.preventDefault();
    alive = false;
  };
  canvas.addEventListener("webglcontextlost", handleLost);

  return {
    kind: "webgl2",
    software,
    resize(width, height) {
      canvas.width = width;
      canvas.height = height;
    },
    render(u) {
      if (!alive || gl.isContextLost() || canvas.width === 0 || canvas.height === 0) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform2f(loc.resolution, canvas.width, canvas.height);
      gl.uniform2f(loc.mouse, u.mouse[0], u.mouse[1]);
      gl.uniform1f(loc.time, u.time);
      gl.uniform1f(loc.mouseStrength, u.mouseStrength);
      gl.uniform1f(loc.scroll, u.scroll);
      gl.uniform1f(loc.horizon, u.horizon);
      gl.uniform4f(loc.accent, ...u.accent);
      gl.uniform4f(loc.ink, ...u.ink);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    // Sem loseContext(): o mesmo canvas volta a ser usado quando o React
    // remonta o efeito (modo estrito em dev, ou a página voltando a aparecer).
    destroy() {
      alive = false;
      canvas.removeEventListener("webglcontextlost", handleLost);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    },
  };
}

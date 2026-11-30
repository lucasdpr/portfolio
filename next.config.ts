import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Evita que o Turbopack suba até a pasta do usuário procurando a raiz do
  // projeto (há um package-lock.json solto fora deste repositório).
  turbopack: {
    root: path.join(__dirname),
  },

  // React Compiler (estável): memoiza componentes automaticamente, sem
  // useMemo/useCallback espalhados pelo código.
  reactCompiler: true,

  // Modelo recomendado pelo Next 16.4: HTML estático servido na hora e só o
  // que é dinâmico (estatísticas do GitHub) cacheado com `use cache`.
  cacheComponents: true,
  partialPrefetching: true,

  poweredByHeader: false,

  images: {
    // Na Vercel o otimizador de imagem roda de verdade: os prints saem em
    // AVIF/WebP e no tamanho certo para cada tela.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Avatar do GitHub (card "GitHub ao vivo").
      { protocol: "https", hostname: "avatars.githubusercontent.com", pathname: "/u/**" },
    ],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

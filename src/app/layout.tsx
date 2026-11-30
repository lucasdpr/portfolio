import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { CommandPalette } from "@/components/ui/command-palette";
import { SkipLink } from "@/components/ui/skip-link";
import { Spotlight } from "@/components/ui/spotlight";
import { Toaster } from "@/components/ui/toaster";
import { profile, socialLinks } from "@/lib/data";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

// Sem preload: a mono só aparece em rótulos pequenos. Assim a banda inicial
// fica para a Geist Sans, que desenha o título (o maior elemento da tela).
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const title = `${profile.shortName} · ${profile.role}`;
const description = `${profile.role} (${profile.mainStack.join(", ")}). Sistemas web, APIs e PWAs offline em produção. Veja os projetos, baixe o currículo e entre em contato.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.shortName}` },
  description,
  applicationName: profile.shortName,
  authors: [{ name: profile.fullName, url: SITE_URL }],
  creator: profile.fullName,
  keywords: [
    profile.fullName,
    "desenvolvedor full stack",
    "desenvolvedor júnior",
    "portfólio",
    ...profile.mainStack,
    "PWA",
    "Barra Mansa",
    "Volta Redonda",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: profile.shortName,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
  colorScheme: "dark light",
};

// Dados estruturados (schema.org): ajudam o Google a entender quem é a pessoa do site.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.role,
  url: SITE_URL,
  image: `${SITE_URL}/profile.jpg`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Barra Mansa", addressRegion: "RJ", addressCountry: "BR" },
  knowsAbout: profile.mainStack,
  sameAs: socialLinks.filter((link) => link.href.startsWith("https://") && link.slug !== "whatsapp").map((link) => link.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable}`}
      // Rolagem suave nas âncoras, mas troca de página instantânea (Next 16).
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-screen">
        {/* Sem disableTransitionOnChange: ele injeta e remove um <style> global a cada
            carregamento (dois recálculos de estilo da página inteira). As transições
            de cor são desligadas só na troca de tema, em theme-toggle.tsx. */}
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <SkipLink />
          <SiteHeader />
          {/* Linhas verticais da grade, nas bordas da área de conteúdo. */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 left-1/2 z-0 hidden w-full max-w-[1240px] -translate-x-1/2 border-x border-line lg:block"
          />
          <main id="conteudo" tabIndex={-1} className="relative outline-none">
            {children}
          </main>
          <SiteFooter />
          <CommandPalette />
          <Toaster />
          <Spotlight />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}

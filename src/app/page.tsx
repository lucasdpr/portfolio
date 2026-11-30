import type { Metadata } from "next";
import { ViewTransition } from "react";
import { About } from "@/components/home/about";
import { Capabilities } from "@/components/home/capabilities";
import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { LegacyProjectHash } from "@/components/home/legacy-project-hash";
import { ProjectsSection } from "@/components/home/projects-section";
import { Stack } from "@/components/home/stack";
import { TechMarquee, technologies } from "@/components/home/tech-marquee";
import { Timeline } from "@/components/home/timeline";
import { BrandSprite } from "@/components/ui/brand-icon";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Ir para um projeto desliza a home para a esquerda; voltar, para a direita. */
const directional = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export default function Home() {
  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      <div>
        <Hero />
        {/* Cada logo desenhado uma vez; a faixa e a Stack reaproveitam por <use>. */}
        <BrandSprite slugs={technologies().map((item) => item.slug)} />
        <TechMarquee />
        <ProjectsSection />
        <Capabilities />
        <About />
        <Timeline />
        <Stack />
        <Contact />
        <LegacyProjectHash slugs={projects.map((project) => project.slug)} />
      </div>
    </ViewTransition>
  );
}

/** Seções da home (âncoras), na ordem em que aparecem. */
export const SECTIONS = [
  { id: "projetos", label: "Projetos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "sobre", label: "Sobre" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "stack", label: "Stack" },
  { id: "contato", label: "Contato" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

/** Links do menu (o contato vira botão à parte). */
export const NAV_SECTIONS = SECTIONS.filter((section) => section.id !== "contato");

export const projectHref = (slug: string) => `/projetos/${slug}`;

/** Nome compartilhado entre o card da home e o topo da página do projeto (morph da View Transition). */
export const shotTransitionName = (slug: string) => `projeto-${slug}`;

/**
 * Conteúdo central do portfólio.
 *
 * Quase tudo que é "seu" fica aqui: nome, textos, links, tecnologias,
 * projetos, trajetória e habilidades. Edite este arquivo primeiro — a home,
 * as páginas de projeto, o sitemap, a paleta de comandos e as prévias de
 * link se atualizam sozinhos.
 */

export type SkillItem = {
  name: string;
  /** Slug do Simple Icons (simpleicons.org). Precisa estar registrado em
   * `src/components/ui/brand-icon.tsx`. Deixe em branco se a prática não
   * tiver logo de marca (ex: "Design Responsivo"). */
  slug?: string;
};

export type SkillCategory = {
  title: string;
  items: SkillItem[];
};

export type ProjectCategory = "sistema" | "site";

export type Project = {
  /** Identificador curto, usado no endereço da página (ex: /projetos/nexus). */
  slug: string;
  title: string;
  /** Frase curta que aparece em destaque no card. */
  headline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  tags: string[];
  /** Cor de destaque do projeto (detalhes do card e da página). */
  accent: string;
  /** Caminho local (ex: "/projetos/oms.jpg") da imagem principal. Se o
   * arquivo não existir em `public/projetos/`, aparece uma arte gerada. */
  screenshot?: string;
  /** Print da página inteira (pode ser bem alto): na página do projeto ele
   * "rola" dentro da janela conforme a pessoa rola a página. */
  showcase?: string;
  /** Outras telas do projeto, mostradas na galeria. */
  gallery?: string[];
  /** O problema real que o projeto resolveu (aparece antes da solução). */
  problem?: string;
  /** O que o projeto tem de mais forte, em tópicos. */
  highlights?: string[];
  /** Números verificáveis do projeto (contados no código). */
  stats?: { value: string; label: string }[];
  liveUrl?: string;
  repoUrl?: string;
  /** Aviso curto quando não há link público (ex: sistema interno). */
  note?: string;
};

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
  /** "email" ou um slug do Simple Icons (github, linkedin, ...) */
  slug: string;
};

export const profile = {
  fullName: "Lucas Gabriel de Paula Rafael",
  shortName: "Lucas Gabriel",
  firstName: "Lucas",
  role: "Desenvolvedor Full Stack",
  /** Título grande do topo da página. O "\u00a0" (espaço que não quebra)
   * mantém "a operação" junto na mesma linha. */
  headline: "Sistemas que tiram a\u00a0operação do papel.",
  tagline: "Transformo processos feitos no papel e em planilhas em sistemas web, APIs e apps que funcionam offline, com Python, FastAPI, Next.js e PostgreSQL.",
  bio: [
    "Construí sistemas completos para a manutenção de uma siderúrgica: uma API com 120+ endpoints, um painel em cima do SAP com assistente de IA e um app de medição que funciona sem internet.",
    "Disponível para vagas de desenvolvimento full stack.",
  ],
  /** Texto da seção "Sobre" (o último parágrafo aparece em destaque). */
  about: [
    "Sou desenvolvedor full stack em Barra Mansa (RJ) e estudo Engenharia de Software no Centro Universitário de Barra Mansa (UBM), no 6º período, com formatura prevista para 2027.",
    "Comecei em 2025 fazendo sites para clientes como freelancer. Depois, construí sistemas completos para a manutenção de uma siderúrgica, do banco de dados à interface que a equipe usa em campo pelo celular.",
    "Disponível para vagas de desenvolvimento full stack.",
  ],
  education: "Engenharia de Software · 6º período (conclusão em 2027)",
  location: "Barra Mansa - RJ, Brasil",
  city: "Barra Mansa, RJ",
  timeZone: "America/Sao_Paulo",
  email: "lucasgrafael05@gmail.com",
  whatsapp: "5524999597969",
  resumeUrl: "/resume.pdf",
  /** Nome do arquivo quando o recrutador baixa o currículo. */
  resumeFileName: "Curriculo-Lucas-Gabriel-Desenvolvedor.pdf",
  availableForWork: true,
  /** Tecnologias em destaque no topo da página (o que o recrutador lê primeiro). */
  mainStack: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "PostgreSQL"],
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/lucasdpr", slug: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lucasgabrieldepaula/", slug: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/lucasdprdev/", slug: "instagram" },
  { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}`, slug: "whatsapp" },
  { label: "Email", href: `mailto:${profile.email}`, slug: "email" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", slug: "html5" },
      { name: "CSS3", slug: "css" },
      { name: "JavaScript", slug: "javascript" },
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "Three.js", slug: "threedotjs" },
      { name: "Zod", slug: "zod" },
      { name: "PWA", slug: "pwa" },
      { name: "Design Responsivo" },
    ],
  },
  {
    title: "Backend & dados",
    items: [
      { name: "Python", slug: "python" },
      { name: "FastAPI", slug: "fastapi" },
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Express", slug: "express" },
      { name: "Java", slug: "openjdk" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "Neon", slug: "neon" },
      { name: "Pandas", slug: "pandas" },
      { name: "Supabase", slug: "supabase" },
      { name: "MySQL", slug: "mysql" },
    ],
  },
  {
    title: "Ferramentas & deploy",
    items: [
      { name: "Git", slug: "git" },
      { name: "Vite", slug: "vite" },
      { name: "GitHub", slug: "github" },
      // Sem slug: a Microsoft pediu a remoção do ícone do VS Code do Simple Icons.
      { name: "VS Code" },
      { name: "Render", slug: "render" },
      { name: "Vercel", slug: "vercel" },
    ],
  },
];

// `liveUrl`/`repoUrl` ficam de fora quando ainda não há um link público:
// é melhor não mostrar um botão do que mostrar um que não leva a lugar
// nenhum. Os sistemas da siderúrgica não têm link de código de propósito:
// os repositórios citam a empresa. A ordem aqui é a ordem da página
// (os sistemas aparecem primeiro, depois os sites).
export const projects: Project[] = [
  {
    slug: "nexus",
    title: "NEXUS",
    headline: "Pergunte aos documentos da empresa e receba a resposta com a fonte.",
    problem:
      "Manuais, normas e contratos ficam espalhados em PDFs que ninguém encontra na hora certa, e respostas de IA sem fonte não são confiáveis.",
    description:
      "Plataforma de busca em documentos com IA (RAG): os arquivos viram uma base pesquisável e cada resposta cita o documento e a página de onde saiu. Multiempresa, com permissões por coleção aplicadas dentro do próprio banco de dados.",
    highlights: [
      "Ingestão de PDF e DOCX com fila no PostgreSQL e worker, sem serviços extras",
      "Busca híbrida (vetorial com pgvector + texto em português) com fusão RRF",
      "Citações validadas: fonte inexistente é removida e resposta sem fonte vira \"não encontrei\"",
      "Isolamento entre empresas com Row-Level Security, sessão httpOnly e senhas com argon2id",
      "CI com lint, mypy estrito, testes de integração em PostgreSQL real e build Docker",
    ],
    category: "sistema",
    year: "2026",
    tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "pgvector", "Next.js", "TypeScript", "Docker", "GitHub Actions"],
    accent: "#8b5cf6",
    // Contados no repositório: def test_ em apps/api/tests e etapas do ci.yml.
    stats: [
      { value: "100", label: "testes automatizados" },
      { value: "RAG", label: "respostas com fonte" },
      { value: "RLS", label: "isolamento no banco" },
    ],
    screenshot: "/projetos/nexus.jpg",
    gallery: ["/projetos/nexus-biblioteca.jpg", "/projetos/nexus-entrar.jpg"],
    repoUrl: "https://github.com/lucasdpr/nexus",
    note: "Em desenvolvimento · prints da organização de demonstração",
  },
  {
    slug: "oms",
    title: "OMS",
    headline: "Gestão da manutenção industrial, do chão de fábrica à gerência.",
    problem:
      "Inspeções e reparos da oficina eram registrados em papel, sem histórico centralizado nem rastreabilidade do desgaste de cada peça.",
    description:
      "Plataforma de gestão da manutenção de moldes e segmentos de lingotamento contínuo, usada em campo pelo celular e acompanhada pela gerência no painel.",
    highlights: [
      "Painel em tempo real do desgaste de cada peça instalada, por máquina e veio",
      "Sinótico 3D das máquinas em Three.js, com o status de cada posição por cor",
      "Checklists digitais com laudo em PDF e troca guiada por peça reserva",
      "PWA instalável com cache offline, notificações push e auditoria de ações",
      "A mesma API e o mesmo banco atendem também o OMS Logística, o app de pedidos de transporte",
      "Backup diário automático do banco com GitHub Actions",
    ],
    category: "sistema",
    year: "2025–26",
    tags: ["Python", "FastAPI", "PostgreSQL", "Neon", "Pandas", "JavaScript", "Three.js", "PWA", "Web Push", "Render"],
    accent: "#f59e0b",
    // Contados no repositório da API (routers/*.py) e no README do front.
    stats: [
      { value: "120+", label: "endpoints na API" },
      { value: "18", label: "módulos FastAPI" },
      { value: "6", label: "veios monitorados" },
    ],
    screenshot: "/projetos/oms-painel.jpg",
    showcase: "/projetos/oms-painel-completo.jpg",
    gallery: ["/projetos/oms-inspecao.jpg", "/projetos/oms-veios.jpg", "/projetos/oms.jpg"],
    liveUrl: "https://lucasdpr.github.io/oficina-oms/",
  },
  {
    slug: "logistica",
    title: "OMS Logística",
    headline: "Pedidos de caminhão e carreta pelo celular, da aprovação à entrega.",
    description:
      "PWA da logística interna, sobre a mesma API e o mesmo banco da OMS: quem precisa de transporte pede pelo celular, e a equipe da logística aprova, sugere outro horário ou recusa, e depois marca a saída e a entrega. Usa o mesmo login da OMS, e quem não tem conta pede cadastro pelo próprio app. O front é HTML, CSS e JavaScript puro, sem framework nem etapa de build.",
    highlights: [
      "Pedido em 4 passos, com atalho para repetir um anterior e uma grade que mostra os horários já ocupados ou disputados",
      "A logística aprova, recusa com motivo ou sugere outro horário, que a pessoa aceita ou recusa no app; o choque com outro pedido aparece no próprio cartão",
      "Acompanhamento do transporte (aprovado, saiu, entregue) com notificação push a cada etapa",
      "Sem sinal, o pedido fica guardado no aparelho e é enviado sozinho quando a conexão volta",
      "Visão do dia para a logística, histórico com filtros e exportação para planilha, e um quadro de transportes para a TV do escritório",
      "Modo treino no primeiro acesso: a pessoa faz um pedido de mentira, guiada passo a passo, sem enviar nada",
    ],
    category: "sistema",
    year: "2026",
    tags: ["JavaScript", "PWA", "Service Worker", "Web Push", "FastAPI", "PostgreSQL", "Neon", "Render"],
    accent: "#ff8a1f",
    // Contados no app (js/app.js): chamadas distintas a /api/logistica/* (método + rota);
    // o front não tem package.json nem script externo.
    stats: [
      { value: "29", label: "endpoints só da logística" },
      { value: "4", label: "passos para pedir" },
      { value: "0", label: "dependências no front" },
    ],
    screenshot: "/projetos/logistica.jpg",
    gallery: ["/projetos/logistica-celular.jpg", "/projetos/logistica-decidir.jpg", "/projetos/logistica-quadro.jpg"],
    note: "Sistema interno · prints com dados fictícios",
  },
  {
    slug: "orbita",
    title: "Órbita",
    headline: "Site de comunidade integrado ao Discord: login, bingo ao vivo e bot de aniversários.",
    description:
      "Site público de uma comunidade LGBTQIAPN+ brasileira no Discord, ligado ao próprio servidor: membros e impulsos ao vivo, eventos, calendário anual, aniversariantes e apoiadores. Por trás, funções serverless conversam com a API do Discord e guardam o estado em mensagens do próprio bot, sem banco de dados.",
    highlights: [
      "Login com Discord (OAuth2, só nome e foto) e sessão em cookie assinado com HMAC-SHA256",
      "Rota de interações do Discord com assinatura Ed25519 conferida: botão, janela e o comando /aniversario",
      "Bingo ao vivo: cartela gerada pelo ID da conta e conferida no servidor; só a staff sorteia",
      "Aniversários guardados num canal escondido e parabéns diário por rotina agendada (cron), sem repetir no mesmo dia",
      "Trilha sonora própria gerada em Python (NumPy), com loop sem emenda",
    ],
    category: "sistema",
    year: "2026",
    tags: ["JavaScript", "Vercel Functions", "Discord API", "OAuth2", "HTML5", "CSS3", "Python"],
    accent: "#d946ef",
    // Contados no repositório: rotas em api/ (arquivos com "_" são módulos, não rotas).
    stats: [
      { value: "5", label: "funções serverless" },
      { value: "0", label: "banco de dados: estado no Discord" },
      { value: "OAuth2", label: "login com Discord" },
    ],
    screenshot: "/projetos/orbita.jpg",
    showcase: "/projetos/orbita-completo.jpg",
    gallery: ["/projetos/orbita-eventos.jpg", "/projetos/orbita-calendario.jpg"],
    liveUrl: "https://orbita-blue-psi.vercel.app/",
    repoUrl: "https://github.com/lucasdpr/Orbita-",
  },
  {
    slug: "abastecimento",
    title: "Central de Abastecimento",
    headline: "Um painel inteligente em cima das planilhas do SAP.",
    problem:
      "O acompanhamento de ordens de manutenção e da cobrança de fornecedores era feito em planilhas exportadas do SAP.",
    description:
      "PWA que acompanha ordens de manutenção a partir das planilhas exportadas do SAP e aponta o que precisa ser cobrado.",
    highlights: [
      "Importação das planilhas do SAP com detecção de mudanças a cada importação",
      "Dashboard com KPIs e gráficos, follow-up de fornecedores e exportação para Excel",
      "Assistente de IA que responde consultando o banco por ordem, pedido ou fornecedor",
      "Perfis de acesso, login por matrícula e notificações push",
    ],
    category: "sistema",
    year: "2026",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Neon", "Tailwind CSS", "Recharts", "ExcelJS", "IA", "Web Push"],
    accent: "#06b6d4",
    screenshot: "/projetos/abastecimento.jpg",
    note: "Sistema interno · demonstração sob pedido",
  },
  {
    slug: "pass-line",
    title: "Pass-Line",
    headline: "Fichas de medição em papel viraram um app que funciona offline.",
    problem:
      "As fichas de medição das máquinas eram preenchidas em papel, num ambiente onde o sinal de internet nem sempre chega.",
    description:
      "PWA offline-first que digitaliza quatro fichas de inspeção de máquinas de lingotamento contínuo.",
    highlights: [
      "Alerta visual para medidas fora da tolerância durante o preenchimento",
      "Dados salvos no aparelho (IndexedDB) com fila de sincronização",
      "PDF oficial gerado no servidor a partir dos dados confirmados no banco",
    ],
    category: "sistema",
    year: "2026",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Dexie.js", "PWA", "pdf-lib", "Zod", "Zustand"],
    accent: "#10b981",
    screenshot: "/projetos/passe-line.jpg",
    note: "Sistema interno · demonstração sob pedido",
  },
  {
    slug: "economy-bot",
    title: "Economy Bot",
    headline: "Bot de Discord com economia, loja e painel web.",
    description:
      "Bot de economia para servidores do Discord com carteira, banco, loja de cargos e ranking, e um site onde os administradores entram com a conta do Discord para gerenciar tudo.",
    highlights: [
      "13 comandos de barra (/) com recompensas, transferências, roubo e banco",
      "Login com Discord (OAuth2) e painel de gestão da loja e da moeda por servidor",
      "Página pública de ranking e loja de cada servidor",
      "Plano Premium por servidor, ativado pelo painel do dono do bot",
    ],
    category: "sistema",
    year: "2026",
    tags: ["Node.js", "discord.js", "Express", "EJS", "SQLite", "OAuth2", "Render"],
    accent: "#6366f1",
    stats: [{ value: "13", label: "comandos de barra" }],
    screenshot: "/projetos/economy-bot.jpg",
    showcase: "/projetos/economy-bot-completo.jpg",
    gallery: ["/projetos/economy-bot-ranking.jpg"],
    repoUrl: "https://github.com/lucasdpr/economy-bot",
    note: "Prints com dados de demonstração",
  },
  {
    slug: "bad-luck",
    title: "Bad Luck Tattoo & Piercing",
    headline: "Estúdio de tattoo e piercing com explorador interativo e agendamento pelo WhatsApp.",
    description:
      "Site para o estúdio Bad Luck, de Barra Mansa (RJ), com uma área para piercing e outra para tattoo. Cada parte tem uma interação própria e o agendamento monta a mensagem e envia para o WhatsApp de quem vai atender.",
    highlights: [
      "Explorador com mapas ilustrados e pontos clicáveis por região do corpo",
      "Vitrine com 50 joias em 6 categorias: filtro, zoom e botão \"Separar\", que leva a joia junto no agendamento",
      "Agendamento passo a passo com um celular que mostra a mensagem sendo montada ao vivo",
      "Mensagem vai para o WhatsApp de quem atende: piercing, tattoo ou as duas, cada uma para a pessoa certa",
      "Portfólio com filtro por estilo e um baralho que sorteia a próxima tattoo",
    ],
    category: "site",
    year: "2026",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    accent: "#e11d48",
    screenshot: "/projetos/bad-luck.jpg",
    showcase: "/projetos/bad-luck-completo.jpg",
    gallery: ["/projetos/bad-luck-piercing.jpg", "/projetos/bad-luck-agendamento.jpg", "/projetos/bad-luck-tattoo.jpg"],
    liveUrl: "https://badlucktattoepiercing.vercel.app/",
    repoUrl: "https://github.com/lucasdpr/badlucktattoepiercing",
    note: "Versão de demonstração · fotos provisórias",
  },
  {
    slug: "noctun",
    title: "Noctun Tarot",
    headline: "Site de leituras de tarot com loja e pedido pelo WhatsApp.",
    description:
      "Site para leituras de tarot e venda de velas e banhos, com experiência interativa e pedido rápido pelo celular.",
    highlights: [
      "Carta do dia interativa e fase da lua calculada no navegador",
      "Carrinho que guarda o pedido no aparelho e monta a mensagem para o WhatsApp",
      "Design próprio, responsivo e com imagens otimizadas (WebP em dois tamanhos)",
    ],
    category: "site",
    year: "2026",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    accent: "#c8a24a",
    screenshot: "/projetos/noctun.jpg",
    liveUrl: "https://noctun.vercel.app/",
    repoUrl: "https://github.com/lucasdpr/Noctun",
  },
  {
    slug: "rts-epi",
    title: "RTS EPI",
    headline: "Catálogo digital: meu primeiro projeto vendido como freelancer.",
    description:
      "Site e catálogo digital para um fornecedor de equipamentos de proteção individual, no ar e em uso pelo cliente, otimizado para o celular e para contato rápido via WhatsApp.",
    category: "site",
    year: "2025",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    accent: "#f97316",
    screenshot: "/projetos/rts-epi.jpg",
    liveUrl: "https://rts-epi-frontend.vercel.app/",
    // Repositório encontrado automaticamente a partir da pasta local do
    // projeto (rts-epi-frontend-main) — confira se é este mesmo.
    repoUrl: "https://github.com/bloominglies/rts-epi-frontend",
  },
  {
    slug: "oficina-do-ar",
    title: "Oficina do Ar",
    headline: "Site institucional em produção, com domínio próprio.",
    description:
      "Site para uma oficina especializada em ar-condicionado automotivo em Volta Redonda (RJ), apresentando os serviços e facilitando o contato de novos clientes.",
    category: "site",
    year: "2025",
    tags: ["HTML5", "CSS3", "JavaScript"],
    accent: "#0ea5e9",
    screenshot: "/projetos/oficina-do-ar.jpg",
    liveUrl: "https://oficinadoar.xyz",
  },
  {
    slug: "casa-de-mainha",
    title: "Casa de Mainha",
    headline: "Cafeteria e confeitaria: cardápio por categoria, mapa e contato pelo WhatsApp.",
    description:
      "Site de uma cafeteria e confeitaria em Barra Mansa (RJ), com identidade afetiva (azulejos, fotos em polaroide e letra manuscrita): cardápio em abas por categoria, como chegar com mapa e contato direto pelo WhatsApp.",
    category: "site",
    year: "2026",
    tags: ["HTML5", "CSS3", "JavaScript"],
    accent: "#9f1239",
    screenshot: "/projetos/casa-de-mainha.jpg",
    gallery: ["/projetos/casa-de-mainha-cardapio.jpg"],
    note: "Sem link público no momento",
  },
  {
    slug: "barro",
    title: "Barro Interiores",
    headline: "Estúdio de interiores apresentado por uma paleta de quatro tons de terra.",
    description:
      "Site de apresentação de um estúdio de interiores: manifesto, cinco ambientes de um mesmo apartamento e a paleta de quatro tons que se repete em cada projeto. Direção de arte com tipografia serifada, cores de terra e imagens grandes.",
    category: "site",
    year: "2026",
    tags: ["HTML5", "CSS3", "JavaScript"],
    accent: "#9c4a34",
    screenshot: "/projetos/barro.jpg",
    gallery: ["/projetos/barro-ambientes.jpg", "/projetos/barro-paleta.jpg"],
    repoUrl: "https://github.com/lucasdpr/tons-de-terra-guilherme-",
  },
  {
    slug: "brasa-da-vila",
    title: "Brasa da Vila",
    headline: "Cardápio digital com pedido direto no WhatsApp.",
    description:
      "Demo que criei para apresentar a restaurantes e lanchonetes: cardápio interativo com carrinho que monta o pedido e envia pelo WhatsApp. A marca é fictícia, mas o site é completo e funcional.",
    category: "site",
    year: "2026",
    tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    accent: "#ef4444",
    screenshot: "/projetos/brasa-da-vila.jpg",
    liveUrl: "https://lucasdpr.github.io/Catalogo-de-Apresentacao/",
    note: "Demo de vendas · marca fictícia",
  },
];

// Trajetória como desenvolvedor (datas dos projetos em `projects`).
export const timeline: TimelineItem[] = [
  {
    period: "2025",
    title: "Primeiros projetos para clientes",
    place: "Freelancer",
    description:
      "RTS EPI, catálogo digital e meu primeiro projeto vendido, e o site da Oficina do Ar, no ar com domínio próprio.",
  },
  {
    period: "2025 – 2026",
    title: "OMS — gestão da manutenção industrial",
    place: "Python, FastAPI, PostgreSQL e PWA",
    description:
      "API com 120+ endpoints, painel em tempo real do desgaste das peças, visualização 3D das máquinas e laudos em PDF. Em 2026, a mesma API passou a atender o app de logística.",
  },
  {
    period: "2026",
    title: "Central de Abastecimento, Pass-Line e NEXUS",
    place: "Next.js, TypeScript, PostgreSQL e IA",
    description: "Painel sobre as planilhas do SAP com assistente de IA, app de medição que funciona sem internet e uma plataforma de busca em documentos com IA (RAG).",
  },
  {
    period: "2026",
    title: "Órbita e novos sites",
    place: "Discord, funções serverless e negócios locais",
    description:
      "Site da comunidade Órbita integrado ao Discord (login, bingo ao vivo e rotinas agendadas) e sites para um estúdio de tattoo e piercing, uma cafeteria e um estúdio de interiores.",
  },
  {
    period: "Atual",
    title: "Engenharia de Software",
    place: "Centro Universitário de Barra Mansa (UBM), 6º período",
    description: "Conclusão prevista para 2027.",
  },
];

/** Como eu trabalho (aparece no "Sobre"). */
export const workflow = [
  {
    title: "Entender",
    description: "Converso com quem vai usar e entendo o processo de verdade antes de escrever a primeira linha de código.",
  },
  {
    title: "Planejar",
    description: "Modelo o banco de dados e a arquitetura a partir do fluxo real de trabalho, não do que parece bonito no papel.",
  },
  {
    title: "Construir",
    description: "Entregas pequenas, versionadas no Git e testadas, validando com quem usa a cada etapa.",
  },
  {
    title: "Entregar",
    description: "Publico, documento e acompanho o uso real. O projeto não termina no deploy.",
  },
];

export type CapabilityDemo = "dashboard" | "offline" | "sites" | "assistant" | "integrations";

/** O que eu sei fazer: cada item aponta para projetos reais (pelos slugs). */
export const capabilities: {
  demo: CapabilityDemo;
  title: string;
  description: string;
  usedIn: string[];
  stack: string[];
}[] = [
  {
    demo: "dashboard",
    title: "Sistemas completos, do banco à interface",
    description: "API REST, banco relacional, painéis com indicadores, auditoria e controle de acesso por perfil.",
    usedIn: ["nexus", "oms", "abastecimento"],
    stack: ["FastAPI", "Next.js", "PostgreSQL", "Recharts"],
  },
  {
    demo: "offline",
    title: "Apps que funcionam offline",
    description: "PWAs instaláveis que salvam os dados no aparelho e sincronizam quando a conexão volta.",
    usedIn: ["pass-line", "logistica", "oms"],
    stack: ["Service Worker", "Dexie.js", "Supabase"],
  },
  {
    demo: "assistant",
    title: "IA integrada ao sistema",
    description: "Respostas que consultam o banco e citam a fonte: busca em documentos com RAG e assistente que encontra ordens, pedidos e fornecedores.",
    usedIn: ["nexus", "abastecimento"],
    stack: ["RAG", "pgvector", "LLMs", "PostgreSQL"],
  },
  {
    demo: "integrations",
    title: "Integrações e bots",
    description: "Bots e sites que conversam com plataformas de terceiros: login com OAuth2, comandos e botões no Discord, assinaturas conferidas e rotinas agendadas.",
    usedIn: ["orbita", "economy-bot"],
    stack: ["Discord API", "OAuth2", "Node.js", "Serverless"],
  },
  {
    demo: "sites",
    title: "Sites responsivos",
    description: "Sites e catálogos pensados primeiro pro celular, com contato direto pelo WhatsApp.",
    usedIn: ["bad-luck", "rts-epi", "oficina-do-ar"],
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

/** Números de destaque, todos contados a partir do conteúdo acima. */
export function getFacts() {
  const systems = projects.filter((project) => project.category === "sistema").length;
  const sites = projects.length - systems;
  const live = projects.filter((project) => project.liveUrl).length;
  return [
    // Contado no código da API da OMS (routers/*.py): 122 rotas em out/2026.
    { value: "120+", label: "endpoints na API da OMS" },
    { value: String(projects.length), label: `projetos: ${systems} sistemas e ${sites} sites` },
    { value: String(live), label: "projetos no ar" },
    { value: "2027", label: "formatura em Eng. de Software" },
  ];
}

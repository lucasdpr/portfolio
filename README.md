# Portfólio · Lucas Gabriel

Portfólio de desenvolvedor full stack: projetos com página própria, stack, trajetória e contato.
Feito para abrir rápido, funcionar em qualquer navegador e passar por auditoria de acessibilidade.

## Stack

- **Next.js 16.4** (App Router, Turbopack) com **Cache Components** e Partial Prefetching
- **React 19.3**: `<ViewTransition>` estável e **React Compiler** (memoização automática)
- **TypeScript**, **Tailwind CSS 4.3**
- **WebGPU** com shader WGSL escrito à mão (plano B em WebGL 2, sem three.js)
- CSS moderno: animações ligadas à rolagem (`animation-timeline`), `<dialog>` e `popover` nativos com `@starting-style`
- Ícones de marca locais (`simple-icons`, SVG no HTML) e Phosphor Icons

## Destaques técnicos

- **Fundo do topo na GPU.** Campo de pontos em perspectiva que reage ao mouse
  (`src/components/home/field-*.ts`). Ordem de tentativa: WebGPU → WebGL 2 → versão em CSS.
  Para de desenhar fora da tela e com a aba escondida, baixa a resolução se a GPU não acompanhar
  e mostra um quadro parado com "reduzir movimento" ou GPU emulada por software.
  Abra com `?render=webgl` para testar o plano B.
- **Páginas de projeto estáticas** (`/projetos/[slug]`), cada uma com metadados, dados estruturados
  e imagem de prévia de link próprios. O print do card "viaja" até o topo da página com View Transitions.
- **Zero dependência de animação.** Revelações por rolagem, demos e modais são CSS. O JavaScript
  no cliente fica restrito ao cabeçalho, à paleta de comandos (⌘K / Ctrl+K), ao tema e ao fundo WebGPU.
- **Links antigos** (`/#projeto-nexus`) continuam funcionando e levam à página nova.

## Qualidade (medido)

| | Performance | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| Desktop (Lighthouse) | 99–100 | 100 | 100 | 100 |
| Celular (Lighthouse, CPU 4× mais lenta, sem GPU) | 76–87 | 100 | 100 | 100 |

Home, `next start` local, várias rodadas (a nota de celular varia com a velocidade da máquina).
As páginas de projeto ficam em 92–96 no celular. A home caiu em relação à primeira versão
(92–93) porque cresceu: 13 projetos e a faixa de logos, cerca de 1.400 elementos.

axe-core (WCAG 2.2 AA): nenhuma violação na home e nas páginas de projeto, em tema claro e escuro.

## Rodando

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

Variável opcional na Vercel: `GITHUB_TOKEN` (token só de leitura). Sem ele, o card "GitHub ao vivo"
depende do limite da API pública e some se a busca falhar.

## Estrutura

```
src/
  app/                  rotas, layout, imagens de prévia (opengraph-image), sitemap, ícones
    projetos/[slug]/    página de cada projeto
  components/
    home/               seções da home e o fundo WebGPU
    layout/             cabeçalho, rodapé, tema
    project/            galeria da página de projeto
    ui/                 peças reutilizáveis (seção, janela, ícones, paleta, toasts)
  lib/
    data.ts             todo o conteúdo do site
    projects.ts         projetos com imagens conferidas no servidor
```

Para trocar textos, projetos, foto ou currículo, veja [PERSONALIZAR.md](PERSONALIZAR.md).

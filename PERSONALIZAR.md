# Como personalizar este portfólio

Em ordem de prioridade, o que editar e onde.

## 1. Conteúdo (o arquivo mais importante)

Quase tudo fica em [`src/lib/data.ts`](src/lib/data.ts):

- `profile`: nome, cargo, **título do topo** (`headline`), textos (`bio`, `about`),
  cidade, e-mail, WhatsApp, link do currículo e a stack em destaque (`mainStack`).
  - No `headline`, o ` ` é um espaço que não quebra: mantém "a operação" junto
    na mesma linha. Se trocar o título, pode tirar.
  - O primeiro parágrafo de `bio` aparece no topo da página; `about` é o texto da seção "Sobre".
- `socialLinks`: GitHub, LinkedIn, Instagram, WhatsApp e e-mail.
- `skillCategories`: a stack por categoria. O `slug` é o nome do ícone no
  [Simple Icons](https://simpleicons.org/) (veja o item 7).
- `projects`: os projetos (item 3).
- `timeline`: a trajetória.
- `workflow`: os 4 passos de "Como eu trabalho".
- `capabilities`: os cards de "O que eu sei fazer". O campo `usedIn` aponta para
  projetos pelo `slug` e vira link para a página de cada um.
- `getFacts()`: os números de destaque do topo, contados a partir dos projetos.

Salvou, a página atualiza sozinha no `npm run dev`.

## 2. Foto

`public/profile.jpg` (vertical, 4:5 funciona melhor). Sem o arquivo, aparece a
inicial do nome no lugar.

## 3. Projetos

Cada item de `projects` vira um card na home e uma página própria em
`/projetos/<slug>`, com prévia de link (LinkedIn/WhatsApp) gerada sozinha.

- `category`: `"sistema"` entra na grade principal (os dois primeiros em destaque; os
  outros se arrumam sozinhos em linhas de 2 e de 3, sem deixar buraco); `"site"` entra
  na lista de sites. A ordem do array é a ordem na página.
- `screenshot`: print principal (card e topo da página). Salve em `public/projetos/`,
  de preferência em 16:10 (ex: 1600×1000).
- `showcase` (opcional): print da página inteira, bem alto. Na página do projeto ele
  "rola" dentro da janela conforme a pessoa rola a página; no card da home (sistemas),
  desce sozinho quando o mouse passa por cima.
- `gallery`: outras telas, mostradas em "Outras telas" (clique amplia).
- `problem`, `description`, `highlights` e `stats`: o texto da página. Os `stats`
  também aparecem no card.
- `accent`: cor do projeto (detalhes do card e da página).
- `liveUrl`, `repoUrl` e `note`: links e aviso curto (ex: "Sistema interno").
  Sistema interno sem link: prints com dados fictícios e um `note` dizendo isso.
- `real: true`: projeto feito para uma demanda real (cliente ou empresa). Ganha o selo
  "Projeto real" no card e na página e entra na conta do topo. Projetos pessoais e
  demos ficam sem ele (e vale dizer no `note` quando é demonstração).

Links antigos no formato `/#projeto-nexus` (de currículos e e-mails já enviados)
continuam funcionando: levam à página nova.

## 4. Currículo em PDF

O botão "Baixar currículo" entrega `public/resume.pdf` (baixado com o nome de
`profile.resumeFileName`).

O arquivo-fonte fica em [`curriculo/curriculo.html`](curriculo/curriculo.html),
com as fontes. Para atualizar:

1. Edite o texto em `curriculo/curriculo.html`.
2. Abra no Chrome → Imprimir → Destino "Salvar como PDF", Margens "Nenhuma",
   marque "Gráficos de plano de fundo".
3. Salve por cima de `public/resume.pdf` e confira que ficou em 1 página.

## 5. Contato

Não há formulário: a seção de contato tem ações diretas (copiar e-mail, escrever
pelo Gmail, WhatsApp, LinkedIn, GitHub e currículo). Para receber mensagens por um
formulário de verdade, dá para usar [Resend](https://resend.com) numa Server Action
(precisa de conta e chave de API na Vercel).

## 6. Cores e fontes

- Cores: variáveis no topo de [`src/app/globals.css`](src/app/globals.css), uma
  versão para o tema claro (`:root`) e outra para o escuro (`.dark`). A cor de
  destaque é `--accent`. Se mudar, ajuste também `PALETTES` em
  `src/components/home/hero-field.tsx` (cores do fundo do topo).
- Fontes: Geist e Geist Mono, em [`src/app/layout.tsx`](src/app/layout.tsx). As
  imagens de prévia de link usam os arquivos de `assets/og/`.

## 7. Ícones de tecnologia

Os logos ficam no próprio site (sem CDN externo), em
[`src/components/ui/brand-icon.tsx`](src/components/ui/brand-icon.tsx). Para um
ícone novo:

1. Ache o nome no [Simple Icons](https://simpleicons.org/) (ex: "Docker" → `docker`).
2. Importe `siDocker` e registre `docker: siDocker` em `ICONS`.
3. Para aparecer nas tags dos projetos, adicione `"Docker": "docker"` em `TAG_TO_SLUG`.

LinkedIn e VS Code não existem lá (a Microsoft pediu a remoção): o LinkedIn usa o
ícone do Phosphor.

## 8. Efeitos

- **Fundo do topo (WebGPU):** shader em
  [`src/components/home/field-shaders.ts`](src/components/home/field-shaders.ts)
  (a mesma conta em WGSL e GLSL; mude as duas), renderizador em `field-renderer.ts`
  e componente em `hero-field.tsx`. `?render=webgl` no endereço força o plano B.
- **Revelação ao rolar:** classes `reveal` (texto e cards) e `reveal-clip` (molduras que
  "abrem"), CSS puro em `globals.css`.
- **Frase que gira no topo** ("Eu construo ..."): lista `BUILDS` em
  `src/components/home/hero.tsx`. São 5 palavras; se mudar a quantidade, ajuste os
  passos de `@keyframes rotate-words` em `globals.css`.
- **Números do topo contando:** `src/components/ui/count-up.tsx` (CSS com `@property`).
- **Faixa de logos:** `src/components/home/tech-marquee.tsx`, montada sozinha a partir da
  stack e das tags dos projetos.
- **Luz que segue o mouse:** qualquer elemento com `data-spotlight` e a classe
  `spotlight` (a cor vem de `--spot`); o ouvinte único fica em `src/components/ui/spotlight.tsx`.
- **Transição entre páginas:** `<ViewTransition>` em `src/app/page.tsx`,
  `src/app/projetos/[slug]/page.tsx` e no card do projeto. As animações ficam no fim de `globals.css`.
- **Tema:** o botão espalha o novo tema num círculo (`theme-toggle.tsx`).
- **Paleta de comandos** (⌘K / Ctrl+K ou "Buscar" no menu): `src/components/ui/command-palette.tsx`.
- Tudo respeita "reduzir movimento" do sistema operacional.

## 9. GitHub ao vivo, prévia do link e busca

- O card "GitHub ao vivo" busca os números na API do GitHub e guarda por algumas
  horas. Para não depender do limite da API pública, crie um token só de leitura e
  salve na Vercel como `GITHUB_TOKEN`. Se a busca falhar, o card só não aparece.
- Prévias de link: `src/app/opengraph-image.tsx` (home) e
  `src/app/projetos/[slug]/opengraph-image.tsx` (cada projeto).
- O endereço usado nos metadados vem de `src/lib/site-url.ts` (na Vercel é detectado
  sozinho, inclusive com domínio próprio). `robots.ts` e `sitemap.ts` cuidam do Google.

## 10. Rodando e publicando

```bash
npm run dev
```

Abre em [http://localhost:3000](http://localhost:3000). Para publicar, basta subir
para o GitHub: a Vercel faz o deploy sozinha a cada push.

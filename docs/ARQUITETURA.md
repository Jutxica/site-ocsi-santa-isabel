# Arquitetura Técnica — Website O.C.S.I.

## 1. Stack & Ferramentas
- **Framework:** Next.js 15 (App Router, Static Site Generation via `generateStaticParams`)
- **Linguagem:** TypeScript (strict mode)
- **Estilização:** Tailwind CSS v4 (`@theme inline` em `src/app/globals.css`)
- **Ícones:** `lucide-react` (apenas ícones funcionais)
- **Otimização de Mídia:** `sharp` (conversão WebP e recorte de logotipos transparentes)
- **Animações:** `MarsScrollProvider` (IntersectionObserver bidirecional nativo, zero bibliotecas de animação)

## 2. Estrutura de Pastas

```text
├── DESIGN.md                        # Filosofia visual, paleta, tipografia e regras de gosto
├── README.md                        # Guia rápido de uso e execução
├── docs/
│   ├── PRD.md                       # Documento de Requisitos do Produto
│   ├── ARQUITETURA.md               # Este documento
│   └── TODO.md                      # Roadmap de entregas e próximos passos
├── public/images/                   # 99+ imagens otimizadas em WebP e logos PNG limpos
└── src/
    ├── app/
    │   ├── globals.css              # Tokens, escala fluida TV/4K e Mars Scroll CSS
    │   ├── layout.tsx               # Fontes Google (Fraunces + Plus Jakarta Sans)
    │   ├── page.tsx                 # Redirect "/" -> "/pt"
    │   └── [locale]/                # Rotas estáticas geradas para "pt" e "en"
    │       ├── layout.tsx           # Header + MarsScrollProvider + Footer
    │       ├── page.tsx             # Home
    │       ├── quem-somos/          # Sobre, /historico, /grupos, /equipe
    │       ├── mana-titi/           # Fundadora Irmã Domingas
    │       ├── organograma/         # Estrutura Organizacional Interativa
    │       ├── o-que-fazemos/       # Visão geral + 6 subpáginas de programas
    │       ├── gala-solidaria/      # Giving Gala 2026
    │       ├── o-que-ja-fizemos/    # Histórico de projetos
    │       ├── noticias/            # Portal de Notícias + /[slug]
    │       ├── blog/                # Blog / Reflexões + /[slug]
    │       ├── transparencia/       # Prestação de contas
    │       ├── premiacoes/          # Reconhecimentos
    │       ├── parcerias/           # Parceiros & Voluntariado
    │       ├── doe-agora/           # Doações (PayPal, AO, PT, EUA 501c3)
    │       └── contactos/           # Contactos oficiais
    ├── components/                  # Header, Footer, PageHero, Lightbox, YouTubeEmbed, etc.
    ├── data/
    │   └── content-posts.ts         # Base tipada de Notícias e Artigos do Blog (PT/EN)
    ├── i18n/                        # types.ts, pt.ts, en.ts, index.ts
    └── lib/
        └── site-config.ts           # Links externos, bancos, parceiros e catálogo YouTube
```

## 3. Como Adicionar Novas Notícias ou Artigos no Blog
1. Abra `src/data/content-posts.ts`.
2. Adicione um novo item ao array `NEWS_ITEMS` (para Notícias) ou `BLOG_POSTS` (para Blog), preenchendo os campos `pt` e `en` e indicando o caminho da imagem em `public/images/...`.
3. Execute `npm run build` — o Next.js gera automaticamente a página estática em `/pt/noticias/<slug>` e `/en/noticias/<slug>` (ou `/blog/<slug>`).

## 4. Deploy Recomendado
O projeto é 100% compatível com **Vercel** ou **Netlify** diretamente a partir do repositório GitHub `Jutxica/site-ocsi-santa-isabel`:
- **Build command:** `npm run build`
- **Node.js:** `20+` ou `22`

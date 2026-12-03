# Obra de Caridade da Criança Santa Isabel (O.C.S.I.) — Website Oficial

Website institucional bilíngue (**Português** e **Inglês**) da **Obra de Caridade da Criança Santa Isabel (O.C.S.I.)**, sediada em Viana, Luanda, Angola — acolhendo, protegendo e educando crianças e jovens desde 1996.

## Stack Tecnológica

- **Next.js 15 (App Router)** + **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (ícones funcionais)
- **Mars Scroll Animations v2.0** (animações de scroll bidirecionais leves, zero dependências)
- **Internacionalização estática (`/pt` e `/en`)** — 46 páginas estáticas geradas

## Documentação do Projeto

- [DESIGN.md](./DESIGN.md) — Filosofia visual, paleta oficial da O.C.S.I., tipografia, responsividade e regras de design
- [docs/PRD.md](./docs/PRD.md) — Documento de Requisitos do Produto (visão, públicos, funcionalidades e requisitos)
- [docs/ARQUITETURA.md](./docs/ARQUITETURA.md) — Arquitetura técnica Next.js, pastas e guia para publicar notícias/blog
- [docs/CMS_GITHUB.md](./docs/CMS_GITHUB.md) — Guia do CMS gratuito com **GitHub API** (nunca dorme + backup automático no Git)
- [docs/CMS_SUPABASE.md](./docs/CMS_SUPABASE.md) — Guia opcional para migrar o CMS para Supabase (PostgreSQL + Storage)
- [docs/TODO.md](./docs/TODO.md) — Lista do que foi concluído e próximos passos

## Estrutura de Páginas

- **Início** (`/pt`, `/en`) — Hero, contadores de impacto, vídeo institucional, destaque Mana Titi, programas e mosaico fotográfico.
- **A Instituição** — Sobre a O.C.S.I. (`/quem-somos`), Nossa História (`/quem-somos/historico`), Fundadora — Mana Titi (`/mana-titi`), Notícias (`/noticias`), Blog & Reflexões (`/blog`), Equipa (`/quem-somos/equipe`), Estrutura Organizacional Interativa (`/organograma`), Grupos de Acolhimento (`/quem-somos/grupos`), Transparência (`/transparencia`) e Prémios e Reconhecimentos (`/premiacoes`).
- **Programas & Projectos** — Visão Geral (`/o-que-fazemos`), Casa da Criança Santa Isabel (`/o-que-fazemos/casa-da-crianca`), C.I.C. (`/o-que-fazemos/cic`), Quem Ajuda é Ajudado (`/o-que-fazemos/quem-ajuda-e-ajudado`), Educação — Flor do Saber (`/o-que-fazemos/flor-do-saber`), Coral Flor do Imbondeiro (`/o-que-fazemos/nossa-voz`), Padaria M’Bolo Yetu (`/o-que-fazemos/nosso-pao`), Gala Solidária (`/gala-solidaria`) e Projectos Realizados (`/o-que-ja-fizemos`).
- **Parcerias & Voluntariado** (`/parcerias`)
- **Doar Agora** (`/doe-agora`) — PayPal, transferência bancária (Angola BFA e Portugal BIC) e The Sister Domingas & Friends Foundation 501(c)(3) (EUA).
- **Contactos** (`/contactos`)

## Como executar localmente

```bash
npm install
npm run dev
```

Para build de produção:

```bash
npm run build
npm run start
```

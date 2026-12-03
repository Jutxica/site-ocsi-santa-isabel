# PRD — Product Requirements Document
## Website Institucional da Obra de Caridade da Criança Santa Isabel (O.C.S.I.)

**Versão:** 1.0  
**Data:** 2026  
**Instituição:** Obra de Caridade da Criança Santa Isabel (O.C.S.I.) — Viana, Luanda, Angola  
**Idiomas:** Português (`pt`, padrão) e Inglês (`en`)

---

## 1. Visão Geral & Propósito

A **O.C.S.I.** é uma associação privada sem fins lucrativos, de caráter social e âmbito nacional, regida pela Lei n.º 6/12 (Lei das Associações Privadas em Angola) e pelo Decreto n.º 84/02 (Regulamento das ONGs). Fundada em **1996** pela **Irmã Domingas Loureiro (Mana Titi)** e estabelecida legalmente em **23 de Agosto de 2002**, acolhe, protege e educa crianças e jovens em situação de vulnerabilidade dos 0 aos 22 anos.

O website existe para cumprir quatro objetivos estratégicos:
1. **Converter doações recorrentes e pontuais** (Angola via BFA, Portugal via Banco BIC, Internacional via PayPal e EUA dedutível de impostos via *The Sister Domingas & Friends Foundation 501(c)(3)*).
2. **Demonstrar transparência e governança clara** através de um Organograma Interativo, página de Transparência e apresentação da Equipa.
3. **Contar com dignidade o impacto real** dos dois grandes programas (*Renascer e Crescer* e *Flor do Saber*), das 10 oficinas diárias, do *Coral Flor do Imbondeiro*, da padaria *M’Bolo Yetu* e da *Gala Solidária (Giving Gala)*.
4. **Atrair empresas parceiras e voluntários**, facilitando o contacto direto com a Secretaria via WhatsApp e e-mail.

---

## 2. Públicos-Alvo

| Público | O que procura no site | Ação desejada |
| :--- | :--- | :--- |
| **Benfeitores Individuais (Angola, Portugal, Diáspora & EUA)** | Impacto real das doações, credibilidade, facilidade para doar em KZ, EUR ou USD | Doar via PayPal, copiar IBAN/NIF ou doar via 501(c)(3) |
| **Empresas & Fundações Parceiras** | Governança (Organograma), histórico de 30 anos, transparência, projectos estruturantes | Contactar a Secretaria/Diretoria ou patrocinar a Giving Gala |
| **Voluntários & Amigos da Obra** | Conhecer as actividades, a equipa, os 9 grupos e a história da Mana Titi | Entrar em contacto via WhatsApp e partilhar as canções/notícias |
| **Imprensa & Comunidade** | Notícias atualizadas, reflexões no blog, vídeos oficiais e registos fotográficos | Ler e partilhar notícias, blog e vídeos do canal do YouTube |

---

## 3. Mapa Completo de Funcionalidades e Páginas

Todas as rotas estão disponíveis em `/pt/...` e `/en/...` com geração estática (SSG):

### A. Início (`/[locale]`)
- Hero com citação inspirada em Mateus 25:40, fotografia em destaque e CTAs (*Doar Agora* e *Programas & Projectos*).
- Contadores animados de impacto (`30 anos de atuação`, `+25 projectos`, `406 crianças acolhidas`, `+15.000 beneficiados`) em grade `2×2` no mobile e `4` colunas no desktop.
- Alerta UNICEF Angola + Banner *Quer fazer a diferença?* ligado ao PayPal.
- Seção *Quem Somos* com vídeo institucional do YouTube (`lq-0as-iHmM`).
- Destaque editorial da fundadora *Irmã Domingas Loureiro (Mana Titi)*.
- Cartões dos 3 pilares principais + Mosaico fotográfico *A vida na Casa da Criança* + faixa de Contactos.

### B. A Instituição
- **Sobre a O.C.S.I.** (`/[locale]/quem-somos`): enquadramento legal, missão, valores, vídeo institucional e atalhos ilustrados para todas as páginas da instituição.
- **Nossa História** (`/[locale]/quem-somos/historico`): linha narrativa desde 1996 até hoje + mosaico fotográfico histórico.
- **Fundadora — Mana Titi** (`/[locale]/mana-titi`): biografia completa, lema *“Tudo é pelas Crianças”*, ligação à *Sister Domingas & Friends Foundation 501(c)(3)*, entrevista em vídeo com a Irmã Domingas e galeria.
- **Equipa** (`/[locale]/quem-somos/equipe`): indicadores da equipa (28 colaboradores, cuidado 24h), cartões de liderança com fotografias reais e convite ao Organograma.
- **Estrutura Organizacional** (`/[locale]/organograma`): organograma interativo completo (Direção Geral → Assessoria Direta → 4 Departamentos → 4 Unidades de Missão com filtros interativos) + mosaico *Os rostos por trás de cada setor*.
- **Grupos de Acolhimento** (`/[locale]/quem-somos/grupos`): os 9 grupos (*Anjinhos, Estrelinhas, Azulzinhos, Verdinhas, Vermelhinhos, Rosinhas, Solzinhas, Auroras, Sávio*) com ilustrações, cores simbólicas oficiais e idades.
- **Transparência** (`/[locale]/transparencia`): compromisso ético, 5 pilares de alocação de recursos, ligação à transparência 501(c)(3) e espaço preparado para PDFs futuros.
- **Prémios e Reconhecimentos** (`/[locale]/premiacoes`): marcos de reconhecimento local e internacional (*Dare to Dream Gala*, *Idol Gives Back*, *FMHI*, *Moving Sands*).
- **Notícias** (`/[locale]/noticias` e `/[locale]/noticias/[slug]`): portal de atualizações oficiais da obra com filtro por categoria e página de leitura completa.
- **Blog** (`/[locale]/blog` e `/[locale]/blog/[slug]`): artigos editoriais e reflexões sobre educação, acolhimento, autonomia juvenil e o legado da Mana Titi.

### C. Programas & Projectos
- **Visão Geral** (`/[locale]/o-que-fazemos`)
- **Casa da Criança Santa Isabel** (`/[locale]/o-que-fazemos/casa-da-crianca`): acolhimento + 10 oficinas diárias/semanais com legendas e lightbox.
- **C.I.C. — Centro Infantil Comunitário** (`/[locale]/o-que-fazemos/cic`)
- **Quem Ajuda é Ajudado** (`/[locale]/o-que-fazemos/quem-ajuda-e-ajudado`)
- **Educação — Flor do Saber** (`/[locale]/o-que-fazemos/flor-do-saber`): Escolas Esperança e Camosse, formação de professores, encaminhamento jovem + vídeo das salas de formação profissional.
- **Coral Flor do Imbondeiro** (`/[locale]/o-que-fazemos/nossa-voz`): videoteca com 7 canções oficiais + 4 entrevistas do canal `@CasaDaCriancaSantaIsabel` + galeria.
- **Padaria M’Bolo Yetu** (`/[locale]/o-que-fazemos/nosso-pao`)
- **Gala Solidária — Giving Gala 2026** (`/[locale]/gala-solidaria`): os 3 objetivos estruturais (Horta Sustentável, Água & Infraestruturas, Educação & Formação).
- **Projectos Realizados** (`/[locale]/o-que-ja-fizemos`): histórico completo de projetos desenvolvidos e geridos em parceria + mosaico de 30 anos.

### D. Parcerias, Doações & Contactos
- **Parcerias & Voluntariado** (`/[locale]/parcerias`): marquee contínuo dos 6 parceiros, galerias de parceiros e voluntariado + WhatsApp.
- **Doar Agora** (`/[locale]/doe-agora`): seletor interativo de impacto (`$13`, `$42`, `$75`, `$210` USD / KZ + Outro Valor) → PayPal; transferência direta em **Angola (BFA)** e **Portugal (BIC)** com cópia em 1 clique; doação dedutível nos **EUA (501(c)(3))**.
- **Contactos** (`/[locale]/contactos`): telefones Secretaria/Diretoria, e-mails, endereço em Viana/Luanda, redes sociais e botão direto de WhatsApp.

---

## 4. Requisitos Não Funcionais

- **Performance:** Imagens convertidas para WebP (~8,4 MB totais vs. 38,6 MB originais); embeds do YouTube em modo *lazy* (zero iframes no carregamento inicial); 100% páginas estáticas (SSG).
- **Responsividade:** Zero overflow horizontal de `320px` (smartphone) até `2560px+` (Smart TV 4K).
- **Acessibilidade:** Contraste WCAG AA, navegação por teclado, `focus-visible`, `alt` descritivos, `lang` dinâmico e suporte a `prefers-reduced-motion`.
- **Internacionalização:** Troca instantânea `PT ↔ EN` preservando a rota atual, atualizando cabeçalho, submenus, rodapé, metadados e conteúdo.

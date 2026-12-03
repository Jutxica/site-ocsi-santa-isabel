# DESIGN.md — Identidade Visual & Filosofia de Design (O.C.S.I.)

> Antes de criar ou alterar qualquer interface neste repositório, leia este documento.

---

## 1. Filosofia de Design

O website da **Obra de Caridade da Criança Santa Isabel (O.C.S.I.)** foi concebido sob uma filosofia **editorial, humana, luminosa e honesta**:

- **As crianças e a missão são os protagonistas:** a interface recua para que as fotografias reais, os vídeos do Coral Flor do Imbondeiro e a história da Irmã Domingas Loureiro (Mana Titi) falem primeiro.
- **Dignidade sem assistencialismo:** evitamos estética sensacionalista ou escura demais; o site transmite esperança, organização, transparência e calor comunitário.
- **Zero vícios de UI gerada por IA:** sem degradês decorativos em cartões/avatares, sem emojis como ícones, sem ícones clichê (`Sparkles`, `Crown`), sem caixinhas quadradas repetitivas com ícones sobre títulos, sem *ghost cards* (borda + sombra duplicadas) e sem *eyebrows/kickers* repetitivos acima dos headings.

---

## 2. Paleta de Cores Oficial

Extraída diretamente do logotipo do **Imbondeiro (Baobá)** com duas crianças e dos materiais institucionais da O.C.S.I.:

| Token Tailwind | Hex | Papel |
| :--- | :--- | :--- |
| `--color-forest` | `#2F5222` | Cor primária institucional, títulos, identidade botânica |
| `--color-forest-dark` | `#1F3915` | Fundos escuros (Hero, Rodapé, destaques nobres) |
| `--color-forest-light` | `#447033` | Estados sutis e variação de superfície |
| `--color-sage` | `#E4F0DC` | Destaques suaves, caixas de citação e seleção de texto |
| `--color-sage-mid` | `#7EA86E` | Acentos secundários e conectores |
| `--color-terracotta` | `#C55A11` | Cor de ação principal (**Doar Agora**, CTAs e links ativos) |
| `--color-terracotta-dark` | `#9C4409` | Hover de botões principais |
| `--color-terracotta-soft` | `#F8E8DC` | Superfície quente para chamadas secundárias |
| `--color-earth` | `#7A380C` | Rótulos de categoria, detalhes quentes e Casa de Passagem |
| `--color-sand` | `#FAF7F2` | Fundo principal editorial (substitui o branco clínico) |
| `--color-sand-dark` | `#E9E1D3` | Bordas finas (`1px`) e divisórias |
| `--color-ink` | `#221D1A` | Texto principal (alto contraste ≥ 4.5:1) |
| `--color-ink-muted` | `#58504A` | Texto secundário e legendas |

### Cores Simbólicas dos 9 Grupos de Acolhimento
- **Anjinhos:** Branco (`#FFFFFF`)
- **Estrelinhas:** Azul Claro (`#7DD3FC`)
- **Azulzinhos:** Azul (`#2563EB`)
- **Verdinhas:** Verde (`#16A34A`)
- **Vermelhinhos:** Vermelho (`#DC2626`)
- **Rosinhas:** Rosa (`#EC4899`)
- **Solzinhas:** Amarelo (`#EAB308`)
- **Auroras:** Roxo (`#7C3AED`)
- **Sávio:** Terra (`#833C0B`)

---

## 3. Tipografia & Escala Fluida

- **Títulos e Citações (`--font-serif`):** **Fraunces** (weights 500, 600, 700), com `text-wrap: balance` e tracking entre `-0.015em` e `-0.025em`.
- **Interface e Corpo (`--font-sans`):** **Plus Jakarta Sans** (weights 400, 500, 600, 700), medida confortável de leitura `60ch–68ch`.
- **Números e Dados Bancários:** sempre com `tabular-nums` (`font-variant-numeric: tabular-nums`).
- **Escala Responsiva (Smartphone → Smart TV 4K):**
  - `320px–1919px`: raiz `16px`, títulos principais com `clamp(...)`.
  - `1920px+` (Full HD / TV): raiz `18px`, container até `1440px`.
  - `2560px+` (4K / Ultrawide): raiz `20px`.

---

## 4. Superfícies, Fotografia & Movimento

- **Elevação única:** cartões usam **ou** `border border-sand-dark` **ou** sombra limpa — nunca ambos ao mesmo tempo. Raio padrão: `rounded-2xl` (`16px`).
- **Fotografia como protagonista:**
  - Mosaicos editoriais assimétricos (`ImageGalleryLightbox` com `featuredFirst`) abrindo em tela cheia com navegação por teclado e setas.
  - No Hero principal, a foto fica em 100% de nitidez com degradê direcional apenas atrás do texto, mantendo o rosto da criança sempre visível (à direita no desktop/TV, no topo no smartphone).
- **Animações (Mars Scroll Animations v2.0):**
  - Entradas e saídas suaves bidirecionais (`.rv`, `.in`, `.out-top`, `.out-bottom`) em `cubic-bezier(0.2, 0.8, 0.2, 1)` com cascata de `0.08s` por coluna.
  - Marquee contínuo acelerado por GPU nos logotipos dos parceiros (pausa no hover).
  - Respeito integral a `prefers-reduced-motion: reduce`.
- **Superfícies do navegador:** `::selection` em `sage`/`forest-dark`, `:focus-visible` em `terracotta` (2px, offset 3px), `caret-color` em `terracotta`, scrollbar quente em areia e `overflow-x: clip`.

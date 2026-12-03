# CMS da O.C.S.I. com GitHub API (100% Gratuito · Nunca Dorme)

O painel administrativo (`/admin`) da **Obra de Caridade da Criança Santa Isabel (O.C.S.I.)** funciona diretamente com a **GitHub API**, sem necessidade de banco de dados pago nem risco de pausar após 7 dias de inatividade.

## Por que os dados nunca se perdem
- **Backup automático em cada clique:** cada vez que clica em **Guardar Alterações**, o CMS grava um commit no ficheiro `data/cms-db.json` do repositório GitHub.
- **Uploads preservados no Git:** fotos e PDFs carregados no `/admin` são guardados em `public/uploads/<pasta>/` no próprio repositório e ficam disponíveis imediatamente no site.
- **Histórico completo:** se alguém apagar algo por engano, basta restaurar a versão anterior no histórico de commits do GitHub.
- **Botão "Backup JSON":** na barra superior do `/admin`, pode descarregar uma cópia completa de todos os textos, notícias, blog, equipa e configurações com 1 clique.
- **Migração futura garantida:** quando decidir migrar para um banco de dados (Neon, Turso ou Supabase), basta importar o `data/cms-db.json` — toda a estrutura é idêntica.

---

## Configuração em 3 passos (2 minutos)

### Passo 1 — Criar um Token Seguro no GitHub (Fine-Grained PAT)
1. Aceda a: **GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Dê o nome `OCSI-CMS`.
3. Em **Expiration**, escolha a validade mais longa que preferir (ou renove anualmente).
4. Em **Repository access**, selecione **Only select repositories** → escolha `site-ocsi-santa-isabel`.
5. Em **Repository permissions**, ative apenas:
   - **Contents:** `Read and write`
6. Clique em **Generate token** e copie o código (`github_pat_...`).

### Passo 2 — Configurar as Variáveis de Ambiente
Na **Vercel**, **Netlify** ou no seu ficheiro local `.env.local`, adicione:

```env
ADMIN_PASSWORD=escolha-uma-senha-forte-para-a-equipa
ADMIN_SESSION_SECRET=qualquer-frase-longa-aleatoria-de-32-caracteres

GITHUB_TOKEN=github_pat_cole_aqui_o_token
GITHUB_OWNER=Jutxica
GITHUB_REPO=site-ocsi-santa-isabel
GITHUB_BRANCH=main
```

### Passo 3 — Verificar no Painel `/admin`
Abra `/admin`, faça login e verifique na barra superior o selo verde:
> **GitHub API Ativo (Backup Automático)**

A partir daí, todas as edições feitas em produção (Vercel/Netlify) são guardadas com segurança no GitHub e publicadas automaticamente.

---

## Ordem de prioridade de armazenamento
O ficheiro `src/lib/cms-store.ts` deteta automaticamente o modo ativo nesta ordem:
1. **Supabase** (se `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` estiverem definidos)
2. **GitHub API** (se `GITHUB_TOKEN`, `GITHUB_OWNER` e `GITHUB_REPO` estiverem definidos)
3. **Modo Local** (grava em `data/cms-db.json` e `public/uploads/` no disco local)

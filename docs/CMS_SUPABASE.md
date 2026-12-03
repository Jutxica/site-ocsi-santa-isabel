# Guia do CMS & Configuração do Supabase (O.C.S.I.)

O painel de gestão do site está acessível em **`/admin`** (ex: `http://localhost:3005/admin` localmente ou `https://seudominio.org/admin` em produção).

## Acesso Inicial (Modo Local)
- **URL:** `/admin`
- **Senha padrão em desenvolvimento:** `ocsi2026` *(defina `ADMIN_PASSWORD` no `.env.local` e nas variáveis de ambiente da Vercel/Netlify antes de publicar!)*
- Sem Supabase configurado, o CMS funciona **100% em modo local**, gravando alterações em `data/cms-db.json` e uploads em `public/uploads/`.

---

## Como Ligar ao Supabase em Produção (3 Passos — 100% Gratuito)

1. **Crie um projeto gratuito** em [supabase.com](https://supabase.com).
2. **Execute o schema SQL:**
   - No painel do Supabase, abra **SQL Editor** → **New query**.
   - Cole o conteúdo de [`supabase/schema.sql`](../supabase/schema.sql) e clique em **Run**.
   - Isso cria a tabela `public.cms_sections` (com RLS) e o bucket público de Storage `ocsi-media` para imagens e PDFs.
3. **Configure as variáveis de ambiente** (em `.env.local` ou na **Vercel / Netlify**):
   - `ADMIN_PASSWORD` — senha forte para a equipa da O.C.S.I.
   - `ADMIN_SESSION_SECRET` — texto aleatório longo (32+ caracteres)
   - `NEXT_PUBLIC_SUPABASE_URL` — Project URL (Settings → API)
   - `SUPABASE_SERVICE_ROLE_KEY` — Service Role Key (Settings → API — **nunca exponha no frontend!**)

Assim que essas variáveis estiverem ativas, o painel `/admin` muda automaticamente para **"Supabase PostgreSQL + Storage Ativo"** e todas as edições e uploads passam a ser gravados na nuvem com atualização instantânea do site!

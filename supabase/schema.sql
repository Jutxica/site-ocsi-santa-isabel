-- ============================================================================
-- Schema do CMS da Obra de Caridade da Criança Santa Isabel (O.C.S.I.)
-- Execute este SQL no SQL Editor do seu projeto Supabase gratuito.
-- ============================================================================

-- 1. Tabela principal de conteúdos do CMS (JSONB por secção)
create table if not exists public.cms_sections (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Índice para consultas rápidas
create index if not exists idx_cms_sections_updated_at on public.cms_sections (updated_at desc);

-- Ativar Row Level Security (RLS)
alter table public.cms_sections enable row level security;

-- Política: leitura pública permitida (para renderizar o site)
drop policy if exists "Public read cms_sections" on public.cms_sections;
create policy "Public read cms_sections"
  on public.cms_sections
  for select
  using (true);

-- Escrita feita apenas via Service Role Key nas rotas protegidas /api/cms/*

-- 2. Bucket público de Storage para imagens e relatórios PDF
insert into storage.buckets (id, name, public)
values ('ocsi-media', 'ocsi-media', true)
on conflict (id) do nothing;

-- Política: leitura pública dos arquivos no bucket ocsi-media
drop policy if exists "Public read ocsi-media" on storage.objects;
create policy "Public read ocsi-media"
  on storage.objects
  for select
  using (bucket_id = 'ocsi-media');

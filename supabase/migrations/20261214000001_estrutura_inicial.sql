-- Estrutura do conteúdo editável do site Studio Dai Raupp.
-- Leitura pública; escrita apenas para e-mails cadastrados em public.admins.

-- ===== Administradores =====
create table public.admins (
  email text primary key check (email = lower(email))
);
alter table public.admins enable row level security;
-- Sem políticas: a tabela não é acessível pela API, só pelo painel/SQL.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ===== Conteúdo em blocos (home, contato, produtos) =====
create table public.site_conteudo (
  chave text primary key,
  dados jsonb not null default '{}'::jsonb,
  atualizado_em timestamptz not null default now()
);

-- ===== Listas =====
create table public.procedimentos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  titulo text not null,
  resumo text not null default '',
  descricao text[] not null default '{}',
  indicacoes text[] not null default '{}',
  imagem text not null default '',
  galeria text[] not null default '{}',
  mensagem text not null default '',
  ordem integer not null default 0
);

create table public.perguntas (
  id uuid primary key default gen_random_uuid(),
  pergunta text not null,
  resposta text not null default '',
  ordem integer not null default 0
);

create table public.fatores (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  texto text not null default '',
  ordem integer not null default 0
);

-- ===== RLS: todos leem, só admin escreve =====
do $$
declare
  t text;
begin
  foreach t in array array['site_conteudo', 'procedimentos', 'perguntas', 'fatores'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "leitura publica" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "admin insere" on public.%I for insert to authenticated with check ((select public.is_admin()))', t);
    execute format('create policy "admin altera" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('create policy "admin exclui" on public.%I for delete to authenticated using ((select public.is_admin()))', t);
  end loop;
end $$;

-- ===== Fotos =====
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('imagens', 'imagens', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']);

create policy "admin envia imagens" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'imagens' and (select public.is_admin()));

create policy "admin altera imagens" on storage.objects
  for update to authenticated
  using (bucket_id = 'imagens' and (select public.is_admin()));

create policy "admin exclui imagens" on storage.objects
  for delete to authenticated
  using (bucket_id = 'imagens' and (select public.is_admin()));

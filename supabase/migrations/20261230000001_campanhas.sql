-- Campanhas promocionais (sem preço), com ligação opcional com procedimentos.
-- Mesmo padrão das outras tabelas: leitura pública, escrita só para is_admin().

create table public.campanhas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  texto text not null default '',
  imagem text not null default '',
  selo text not null default '',
  mensagem text not null default '',
  -- Datas no horário de Brasília; a campanha aparece do primeiro ao último dia, inclusive
  data_inicio date not null,
  data_fim date not null,
  ativo boolean not null default true,
  ordem integer not null default 0,
  constraint campanhas_periodo_valido check (data_fim >= data_inicio)
);

-- Excluir a campanha ou o procedimento desfaz a ligação
create table public.campanha_procedimentos (
  campanha_id uuid not null references public.campanhas (id) on delete cascade,
  procedimento_id uuid not null references public.procedimentos (id) on delete cascade,
  primary key (campanha_id, procedimento_id)
);
create index campanha_procedimentos_procedimento_idx
  on public.campanha_procedimentos (procedimento_id);

do $$
declare
  t text;
begin
  foreach t in array array['campanhas', 'campanha_procedimentos'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "leitura publica" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "admin insere" on public.%I for insert to authenticated with check ((select public.is_admin()))', t);
    execute format('create policy "admin altera" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('create policy "admin exclui" on public.%I for delete to authenticated using ((select public.is_admin()))', t);
    -- Explícito para não depender dos privilégios padrão do projeto
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

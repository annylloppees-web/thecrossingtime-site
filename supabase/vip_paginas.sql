-- Área VIP: texto completo das páginas exclusivas.
-- O site só publica a prévia; o vip-gate.js pede o resto a esta tabela,
-- e o banco só o entrega a quem tem is_subscriber = true em vip_members.
--
-- LEIAME: para trocar uma matéria VIP, atualizar a linha dela aqui
-- (update public.vip_paginas set html = '...' where caminho = 'materias/x.html').
-- Nunca subir a página completa para o GitHub: o repositório é público.

create table if not exists public.vip_paginas (
  caminho text primary key,            -- ex.: fr/materias/dossie_familia.html
  html text not null,
  atualizado_em timestamptz not null default now()
);

alter table public.vip_paginas enable row level security;
revoke all on public.vip_paginas from anon, authenticated;
grant select on public.vip_paginas to authenticated;

drop policy if exists "assinante le paginas vip" on public.vip_paginas;
create policy "assinante le paginas vip" on public.vip_paginas
  for select to authenticated
  using (exists (
    select 1 from public.vip_members m
    where m.user_id = (select auth.uid()) and m.is_subscriber is true
  ));

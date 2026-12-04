create table if not exists public.member_comments (
  id uuid primary key default gen_random_uuid(),
  member_id text not null check (member_id in (
    'aizere', 'dako', 'nurbakyt', 'ayagoz', 'dakosh',
    'didar', 'damir', 'madi', 'aiym', 'alfiya'
  )),
  body text not null check (char_length(btrim(body)) between 1 and 400),
  created_at timestamptz not null default now()
);

create index if not exists member_comments_member_created_idx
  on public.member_comments (member_id, created_at desc);

alter table public.member_comments enable row level security;

revoke all on table public.member_comments from anon, authenticated;
grant select, insert on table public.member_comments to anon;

drop policy if exists "Public can read member comments" on public.member_comments;
create policy "Public can read member comments"
  on public.member_comments
  for select
  to anon
  using (true);

drop policy if exists "Anyone can add anonymous comments" on public.member_comments;
create policy "Anyone can add anonymous comments"
  on public.member_comments
  for insert
  to anon
  with check (
    member_id in (
      'aizere', 'dako', 'nurbakyt', 'ayagoz', 'dakosh',
      'didar', 'damir', 'madi', 'aiym', 'alfiya'
    )
    and char_length(btrim(body)) between 1 and 400
  );

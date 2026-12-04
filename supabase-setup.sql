create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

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

revoke all on table public.member_comments from public, anon, authenticated;
grant select, insert on table public.member_comments to anon, authenticated;

drop policy if exists "Public can read member comments" on public.member_comments;
create policy "Public can read member comments"
  on public.member_comments
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can add anonymous comments" on public.member_comments;
create policy "Anyone can add anonymous comments"
  on public.member_comments
  for insert
  to anon, authenticated
  with check (
    member_id in (
      'aizere', 'dako', 'nurbakyt', 'ayagoz', 'dakosh',
      'didar', 'damir', 'madi', 'aiym', 'alfiya'
    )
    and char_length(btrim(body)) between 1 and 400
  );

create table if not exists private.admin_credentials (
  singleton boolean primary key default true check (singleton),
  password_hash text not null
);

create table if not exists private.admin_login_attempts (
  singleton boolean primary key default true check (singleton),
  failed_attempts integer not null default 0,
  window_started_at timestamptz,
  locked_until timestamptz
);

insert into private.admin_login_attempts (singleton)
values (true)
on conflict (singleton) do nothing;

revoke all on table private.admin_credentials from public, anon, authenticated;
revoke all on table private.admin_login_attempts from public, anon, authenticated;

create or replace function public.verify_admin_password(candidate text)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
declare
  stored_hash text;
  attempts private.admin_login_attempts%rowtype;
begin
  if candidate is null or pg_catalog.length(candidate) > 128 then
    return false;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(73510429::bigint);
  select * into attempts
    from private.admin_login_attempts
    where singleton = true
    for update;

  if attempts.locked_until is not null and attempts.locked_until > pg_catalog.now() then
    return false;
  end if;

  select password_hash into stored_hash
    from private.admin_credentials
    where singleton = true;

  if stored_hash is null then
    return false;
  end if;

  if extensions.crypt(candidate, stored_hash) = stored_hash then
    update private.admin_login_attempts
      set failed_attempts = 0,
          window_started_at = null,
          locked_until = null
      where singleton = true;
    return true;
  end if;

  if attempts.window_started_at is null
     or attempts.window_started_at < pg_catalog.now() - interval '15 minutes' then
    update private.admin_login_attempts
      set failed_attempts = 1,
          window_started_at = pg_catalog.now(),
          locked_until = null
      where singleton = true;
  else
    update private.admin_login_attempts
      set failed_attempts = attempts.failed_attempts + 1,
          locked_until = case
            when attempts.failed_attempts + 1 >= 5
              then pg_catalog.now() + interval '15 minutes'
            else null
          end
      where singleton = true;
  end if;

  return false;
end;
$$;

create or replace function public.admin_update_comment(
  candidate text,
  target_id uuid,
  replacement text
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
begin
  if not public.verify_admin_password(candidate) then
    return false;
  end if;

  if replacement is null or pg_catalog.char_length(pg_catalog.btrim(replacement)) not between 1 and 400 then
    raise exception 'Пікір 1–400 таңба болуы керек'
      using errcode = '22023';
  end if;

  update public.member_comments
    set body = pg_catalog.btrim(replacement)
    where id = target_id;

  if not found then
    raise exception 'Пікір табылмады' using errcode = 'P0002';
  end if;
  return true;
end;
$$;

create or replace function public.admin_delete_comment(candidate text, target_id uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
begin
  if not public.verify_admin_password(candidate) then
    return false;
  end if;

  delete from public.member_comments where id = target_id;
  if not found then
    raise exception 'Пікір табылмады' using errcode = 'P0002';
  end if;
  return true;
end;
$$;

revoke all on function public.verify_admin_password(text) from public, anon, authenticated;
revoke all on function public.admin_update_comment(text, uuid, text) from public, anon, authenticated;
revoke all on function public.admin_delete_comment(text, uuid) from public, anon, authenticated;

grant execute on function public.verify_admin_password(text) to anon, authenticated;
grant execute on function public.admin_update_comment(text, uuid, text) to anon, authenticated;
grant execute on function public.admin_delete_comment(text, uuid) to anon, authenticated;

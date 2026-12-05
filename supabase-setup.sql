create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.group_members (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,47}$'),
  name text not null check (char_length(btrim(name)) between 1 and 50),
  role text not null default 'Топ мүшесі' check (char_length(btrim(role)) between 1 and 60),
  bio text not null default '' check (char_length(bio) <= 500),
  interests text[] not null default array[]::text[] check (cardinality(interests) <= 8),
  avatar_data_url text check (
    avatar_data_url is null or (
      char_length(avatar_data_url) <= 350000
      and avatar_data_url like 'data:image/jpeg;base64,%'
    )
  ),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

insert into public.group_members (id, name, role, bio, interests, sort_order)
values
  ('aizere', 'Айзере', 'Топ мүшесі', 'Бұл профильді Айзеренің қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 1),
  ('dako', 'Дако', 'Топ мүшесі', 'Бұл профильді Даконың қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 2),
  ('nurbakyt', 'Нурбакыт', 'Топ мүшесі', 'Бұл профильді Нурбакыттың қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 3),
  ('ayagoz', 'Аягоз', 'Топ мүшесі', 'Бұл профильді Аягоздың қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 4),
  ('dakosh', 'Дакош', 'Топ мүшесі', 'Бұл профильді Дакоштың қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 5),
  ('didar', 'Дидар', 'Топ мүшесі', 'Бұл профильді Дидардың қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 6),
  ('damir', 'Дамир', 'Топ мүшесі', 'Бұл профильді Дамирдің қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 7),
  ('madi', 'Мади', 'Топ мүшесі', 'Бұл профильді Мадидің қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 8),
  ('aiym', 'Айым', 'Топ мүшесі', 'Бұл профильді Айымның қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 9),
  ('alfiya', 'Альфия', 'Топ мүшесі', 'Бұл профильді Альфияның қысқаша таныстыруымен толықтырыңыз.', array['Қызығушылығыңызды қосыңыз'], 10)
on conflict (id) do nothing;

alter table public.group_members enable row level security;
revoke all on table public.group_members from public, anon, authenticated;
grant select on table public.group_members to anon, authenticated;

drop policy if exists "Public can read group members" on public.group_members;
create policy "Public can read group members"
  on public.group_members
  for select
  to anon, authenticated
  using (true);

create table if not exists public.member_comments (
  id uuid primary key default gen_random_uuid(),
  member_id text not null check (member_id in (
    'aizere', 'dako', 'nurbakyt', 'ayagoz', 'dakosh',
    'didar', 'damir', 'madi', 'aiym', 'alfiya'
  )),
  body text not null check (char_length(btrim(body)) between 1 and 400),
  created_at timestamptz not null default now()
);

alter table public.member_comments
  drop constraint if exists member_comments_member_id_check;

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
    exists (
      select 1
      from public.group_members as gm
      where gm.id = member_comments.member_id
    )
    and char_length(btrim(body)) between 1 and 400
  );

create table if not exists public.shared_photos (
  id uuid primary key default gen_random_uuid(),
  image_data_url text not null,
  preview_data_url text not null,
  created_at timestamptz not null default now()
);

alter table public.shared_photos
  add column if not exists preview_data_url text;

update public.shared_photos
  set preview_data_url = image_data_url
  where preview_data_url is null;

alter table public.shared_photos
  alter column preview_data_url set not null;

alter table public.shared_photos
  drop constraint if exists shared_photos_image_data_url_check;

alter table public.shared_photos
  add constraint shared_photos_image_data_url_check
  check (
    char_length(image_data_url) <= 11200000
    and (
      image_data_url like 'data:image/jpeg;base64,%'
      or image_data_url like 'data:image/png;base64,%'
      or image_data_url like 'data:image/webp;base64,%'
    )
  );

alter table public.shared_photos
  drop constraint if exists shared_photos_preview_data_url_check;

alter table public.shared_photos
  add constraint shared_photos_preview_data_url_check
  check (
    char_length(preview_data_url) <= 180000
    and preview_data_url like 'data:image/jpeg;base64,%'
  );

create index if not exists shared_photos_created_idx
  on public.shared_photos (created_at desc);

alter table public.shared_photos enable row level security;
revoke all on table public.shared_photos from public, anon, authenticated;
grant select on table public.shared_photos to anon, authenticated;
grant insert (image_data_url, preview_data_url) on table public.shared_photos to anon, authenticated;

drop policy if exists "Public can read shared photos" on public.shared_photos;
create policy "Public can read shared photos"
  on public.shared_photos
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can add shared photos" on public.shared_photos;
create policy "Anyone can add shared photos"
  on public.shared_photos
  for insert
  to anon, authenticated
  with check (
    char_length(image_data_url) <= 11200000
    and (
      image_data_url like 'data:image/jpeg;base64,%'
      or image_data_url like 'data:image/png;base64,%'
      or image_data_url like 'data:image/webp;base64,%'
    )
    and char_length(preview_data_url) <= 180000
    and preview_data_url like 'data:image/jpeg;base64,%'
  );

create table if not exists public.site_settings (
  singleton boolean primary key default true check (singleton),
  logo_data_url text check (
    logo_data_url is null or (
      char_length(logo_data_url) <= 350000
      and logo_data_url like 'data:image/jpeg;base64,%'
    )
  )
);

insert into public.site_settings (singleton, logo_data_url)
values (true, null)
on conflict (singleton) do nothing;

alter table public.site_settings enable row level security;
revoke all on table public.site_settings from public, anon, authenticated;
grant select on table public.site_settings to anon, authenticated;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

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

create or replace function public.admin_update_site_logo(candidate text, replacement text)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
begin
  if not public.verify_admin_password(candidate) then
    return false;
  end if;

  if replacement is not null and (
    pg_catalog.char_length(replacement) > 350000
    or replacement not like 'data:image/jpeg;base64,%'
  ) then
    raise exception 'Белгіше фотосының өлшемі тым үлкен немесе пішімі жарамсыз'
      using errcode = '22023';
  end if;

  insert into public.site_settings (singleton, logo_data_url)
    values (true, replacement)
    on conflict (singleton) do update
      set logo_data_url = excluded.logo_data_url;
  return true;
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

create or replace function public.admin_delete_shared_photo(candidate text, target_id uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
begin
  if not public.verify_admin_password(candidate) then
    return false;
  end if;

  delete from public.shared_photos where id = target_id;
  if not found then
    raise exception 'Фото табылмады' using errcode = 'P0002';
  end if;
  return true;
end;
$$;

create or replace function public.admin_create_member(
  p_candidate text,
  p_member_id text,
  p_member_name text,
  p_bio text,
  p_role text,
  p_interests text[],
  p_avatar_data_url text
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
declare
  next_sort_order integer;
begin
  if not public.verify_admin_password(p_candidate) then
    return false;
  end if;

  if p_member_id is null or p_member_id !~ '^[a-z0-9][a-z0-9-]{0,47}$'
     or p_member_name is null or pg_catalog.char_length(pg_catalog.btrim(p_member_name)) not between 1 and 50
     or p_role is null or pg_catalog.char_length(pg_catalog.btrim(p_role)) not between 1 and 60
     or p_bio is not null and pg_catalog.char_length(p_bio) > 500 then
    raise exception 'Адамның аты, рөлі немесе мәліметі жарамсыз'
      using errcode = '22023';
  end if;

  if coalesce(pg_catalog.cardinality(p_interests), 0) > 8
     or exists (
       select 1
       from pg_catalog.unnest(coalesce(p_interests, array[]::text[])) as item(interest_value)
       where pg_catalog.char_length(pg_catalog.btrim(interest_value)) not between 1 and 40
     ) then
    raise exception '8-ге дейін қызығушылық енгізіңіз (әрқайсысы 1–40 таңба)'
      using errcode = '22023';
  end if;

  if p_avatar_data_url is not null and (
    pg_catalog.char_length(p_avatar_data_url) > 350000
    or p_avatar_data_url not like 'data:image/jpeg;base64,%'
  ) then
    raise exception 'Фото өлшемі тым үлкен немесе пішімі жарамсыз'
      using errcode = '22023';
  end if;

  select coalesce(max(sort_order) + 1, 0)
    into next_sort_order
    from public.group_members;

  insert into public.group_members (
    id, name, role, bio, interests, avatar_data_url, sort_order
  )
  values (
    p_member_id,
    pg_catalog.btrim(p_member_name),
    pg_catalog.btrim(p_role),
    coalesce(pg_catalog.btrim(p_bio), ''),
    array(
      select pg_catalog.btrim(interest_value)
      from pg_catalog.unnest(coalesce(p_interests, array[]::text[])) as item(interest_value)
    ),
    p_avatar_data_url,
    next_sort_order
  );
  return true;
end;
$$;

create or replace function public.admin_update_member(
  p_candidate text,
  p_target_id text,
  p_member_name text,
  p_bio text,
  p_role text,
  p_interests text[],
  p_avatar_data_url text
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
begin
  if not public.verify_admin_password(p_candidate) then
    return false;
  end if;

  if p_member_name is null or pg_catalog.char_length(pg_catalog.btrim(p_member_name)) not between 1 and 50
     or p_role is null or pg_catalog.char_length(pg_catalog.btrim(p_role)) not between 1 and 60
     or p_bio is not null and pg_catalog.char_length(p_bio) > 500 then
    raise exception 'Адамның аты, рөлі немесе мәліметі жарамсыз'
      using errcode = '22023';
  end if;

  if coalesce(pg_catalog.cardinality(p_interests), 0) > 8
     or exists (
       select 1
       from pg_catalog.unnest(coalesce(p_interests, array[]::text[])) as item(interest_value)
       where pg_catalog.char_length(pg_catalog.btrim(interest_value)) not between 1 and 40
     ) then
    raise exception '8-ге дейін қызығушылық енгізіңіз (әрқайсысы 1–40 таңба)'
      using errcode = '22023';
  end if;

  if p_avatar_data_url is not null and (
    pg_catalog.char_length(p_avatar_data_url) > 350000
    or p_avatar_data_url not like 'data:image/jpeg;base64,%'
  ) then
    raise exception 'Фото өлшемі тым үлкен немесе пішімі жарамсыз'
      using errcode = '22023';
  end if;

  update public.group_members
    set name = pg_catalog.btrim(p_member_name),
        role = pg_catalog.btrim(p_role),
        bio = coalesce(pg_catalog.btrim(p_bio), ''),
        interests = array(
          select pg_catalog.btrim(interest_value)
          from pg_catalog.unnest(coalesce(p_interests, array[]::text[])) as item(interest_value)
        ),
        avatar_data_url = p_avatar_data_url
    where id = p_target_id;

  if not found then
    raise exception 'Адам табылмады' using errcode = 'P0002';
  end if;
  return true;
end;
$$;

create or replace function public.admin_delete_member(
  p_candidate text,
  p_target_id text
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, extensions, private
as $$
begin
  if not public.verify_admin_password(p_candidate) then
    return false;
  end if;

  delete from public.member_comments where member_id = p_target_id;
  delete from public.group_members where id = p_target_id;
  if not found then
    raise exception 'Адам табылмады' using errcode = 'P0002';
  end if;
  return true;
end;
$$;

revoke all on function public.verify_admin_password(text) from public, anon, authenticated;
revoke all on function public.admin_update_site_logo(text, text) from public, anon, authenticated;
revoke all on function public.admin_update_comment(text, uuid, text) from public, anon, authenticated;
revoke all on function public.admin_delete_comment(text, uuid) from public, anon, authenticated;
revoke all on function public.admin_delete_shared_photo(text, uuid) from public, anon, authenticated;
revoke all on function public.admin_create_member(text, text, text, text, text, text[], text) from public, anon, authenticated;
revoke all on function public.admin_update_member(text, text, text, text, text, text[], text) from public, anon, authenticated;
revoke all on function public.admin_delete_member(text, text) from public, anon, authenticated;

grant execute on function public.verify_admin_password(text) to anon, authenticated;
grant execute on function public.admin_update_site_logo(text, text) to anon, authenticated;
grant execute on function public.admin_update_comment(text, uuid, text) to anon, authenticated;
grant execute on function public.admin_delete_comment(text, uuid) to anon, authenticated;
grant execute on function public.admin_delete_shared_photo(text, uuid) to anon, authenticated;
grant execute on function public.admin_create_member(text, text, text, text, text, text[], text) to anon, authenticated;
grant execute on function public.admin_update_member(text, text, text, text, text, text[], text) to anon, authenticated;
grant execute on function public.admin_delete_member(text, text) to anon, authenticated;

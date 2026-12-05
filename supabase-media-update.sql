-- RS 24o: үлкен фотолар (50 МБ) және реакциялар.
-- Бұрынғы supabase-setup.sql орындалғаннан КЕЙІН бір рет іске қосыңыз.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800,
  array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Anyone can upload media" on storage.objects;
create policy "Anyone can upload media"
  on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'media' and name ~ '^[0-9a-f-]{36}\.(jpg|png|webp)$');

alter table public.shared_photos alter column image_data_url drop not null;
alter table public.shared_photos add column if not exists media_path text;
alter table public.shared_photos add column if not exists media_kind text;
grant insert (image_data_url, preview_data_url, media_path, media_kind)
  on table public.shared_photos to anon, authenticated;

drop policy if exists "Anyone can add shared photos" on public.shared_photos;
create policy "Anyone can add shared photos"
  on public.shared_photos for insert to anon, authenticated
  with check (
    char_length(preview_data_url) <= 180000
    and preview_data_url like 'data:image/jpeg;base64,%'
    and image_data_url is null
    and media_path is not null
    and media_path ~ '^[0-9a-f-]{36}\.(jpg|png|webp)$'
    and media_kind is not null
    and media_kind = 'image'
  );

create table if not exists public.photo_reactions (
  photo_id uuid not null references public.shared_photos (id) on delete cascade,
  emoji text not null check (emoji in ('❤️', '😂', '🔥')),
  device_id uuid not null,
  primary key (photo_id, emoji, device_id)
);
alter table public.photo_reactions enable row level security;
revoke all on table public.photo_reactions from public, anon, authenticated;

create or replace function public.toggle_reaction(p_photo uuid, p_emoji text, p_device uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.photo_reactions
    where photo_id = p_photo and emoji = p_emoji and device_id = p_device;
  if not found then
    insert into public.photo_reactions (photo_id, emoji, device_id)
      values (p_photo, p_emoji, p_device)
      on conflict do nothing;
  end if;
end;
$$;

create or replace function public.get_reactions(p_photos uuid[], p_device uuid)
returns table (target uuid, symbol text, total bigint, mine boolean)
language sql stable security definer set search_path = ''
as $$
  select photo_id, emoji, count(*), bool_or(device_id = p_device)
  from public.photo_reactions
  where photo_id = any (p_photos)
  group by photo_id, emoji;
$$;

revoke all on function public.toggle_reaction(uuid, text, uuid) from public;
revoke all on function public.get_reactions(uuid[], uuid) from public;
grant execute on function public.toggle_reaction(uuid, text, uuid) to anon, authenticated;
grant execute on function public.get_reactions(uuid[], uuid) to anon, authenticated;

notify pgrst, 'reload schema';

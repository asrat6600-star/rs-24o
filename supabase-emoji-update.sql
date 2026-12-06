-- RS 24o: реакция ретінде кез келген эмодзи (мәтін жазуға болмайды).
alter table public.photo_reactions
  drop constraint if exists photo_reactions_emoji_check;
alter table public.photo_reactions
  add constraint photo_reactions_emoji_check
  check (
    char_length(emoji) <= 16
    and (
      emoji ~ '^[#*0-9]\uFE0F?\u20E3$'
      or emoji ~ '^[\u00A9\u00AE\u200D\u203C\u2049\u20E3\u2122\u2139\u2194-\u21AA\u2300-\u23FF\u24C2\u25AA-\u27BF\u2934\u2935\u2B05-\u2B55\u3030\u303D\u3297\u3299\uFE0F\U0001F000-\U0001FAFF\U000E0020-\U000E007F]+$'
    )
  );

-- бір құрылғыдан бір фотоға ең көбі 10 түрлі реакция
create or replace function public.toggle_reaction(p_photo uuid, p_emoji text, p_device uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.photo_reactions
    where photo_id = p_photo and emoji = p_emoji and device_id = p_device;
  if not found then
    if (select count(*) from public.photo_reactions
        where photo_id = p_photo and device_id = p_device) >= 10 then
      raise exception 'reaction limit' using errcode = '54000';
    end if;
    insert into public.photo_reactions (photo_id, emoji, device_id)
      values (p_photo, p_emoji, p_device)
      on conflict do nothing;
  end if;
end;
$$;

alter table public.photo_reactions
  drop constraint if exists photo_reactions_emoji_check;
alter table public.photo_reactions
  add constraint photo_reactions_emoji_check
  check (emoji in ('❤️','😂','🔥','😍','🥰','😎','🤩','🥳','😮','😢','🤣','😊','👍','👏','🙌','🤝','💯','✨','🎉','🎄','⛄','🎁','🌟','🫶'));

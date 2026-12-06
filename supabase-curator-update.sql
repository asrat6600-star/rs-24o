-- RS 24o: куратор профилі (админ панелінен өзгертіледі, пікір қалдыруға болады).
insert into public.group_members (id, name, role, bio, interests, sort_order)
values ('curator', 'Куанышбаева Фариза', 'Куратор', '', array[]::text[], 9999)
on conflict (id) do nothing;

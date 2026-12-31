-- شغّل هذا الملف كاملاً في Supabase: SQL Editor > New query > Run (يمكن إعادة تشغيله بأمان)
-- 1) غيّر البريد التالي إلى بريدك أنت (حساب المالك الذي يحذف أي تعليق):
create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((auth.jwt() ->> 'email') = 'PUT_YOUR_EMAIL_HERE', false)
$$;

-- تنظيف نسخة الأسماء السابقة (إن كنت شغّلتها)
drop function if exists public.claim_username(text);
drop function if exists public.username_taken(text);
drop function if exists public.my_username();
drop table if exists public.profiles cascade;

-- الإعجابات
create table if not exists public.post_likes (
  post_id text not null check (post_id ~ '^[a-z0-9-]{1,64}$'),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.post_likes enable row level security;
drop policy if exists likes_select_own on public.post_likes;
drop policy if exists likes_insert_own on public.post_likes;
drop policy if exists likes_delete_own on public.post_likes;
create policy likes_select_own on public.post_likes for select using (user_id = auth.uid());
create policy likes_insert_own on public.post_likes for insert to authenticated with check (user_id = auth.uid());
create policy likes_delete_own on public.post_likes for delete to authenticated using (user_id = auth.uid());
create or replace function public.like_count(p text) returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.post_likes where post_id = p
$$;
grant execute on function public.like_count(text) to anon, authenticated;

-- التعليقات
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  post_id text not null check (post_id ~ '^[a-z0-9-]{1,64}$'),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name text not null default '',
  body text not null check (char_length(btrim(body)) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists comments_post_idx on public.comments (post_id, created_at);
alter table public.comments enable row level security;
drop policy if exists comments_read on public.comments;
drop policy if exists comments_insert on public.comments;
drop policy if exists comments_delete on public.comments;
create policy comments_read   on public.comments for select using (true);
create policy comments_insert on public.comments for insert to authenticated with check (user_id = auth.uid());
create policy comments_delete on public.comments for delete to authenticated using (user_id = auth.uid() or public.is_owner());

-- التحقق على الخادم: اسم صالح، أسماء محجوزة للمالك، حدود للتكرار
create or replace function public.comments_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.user_id := auth.uid();
  new.body := btrim(new.body);
  if public.is_owner() then
    new.author_name := 'Doey';
  else
    new.author_name := btrim(new.author_name);
    if char_length(new.author_name) not between 1 and 20 then raise exception 'bad name'; end if;
    if lower(new.author_name) in ('doey','admin','owner','moderator','support') then raise exception 'reserved'; end if;
  end if;
  if (select count(*) from public.comments where user_id = new.user_id and created_at > now() - interval '1 minute') >= 3 then
    raise exception 'too many comments';
  end if;
  if (select count(*) from public.comments where post_id = new.post_id and created_at > now() - interval '1 minute') >= 30 then
    raise exception 'busy';
  end if;
  return new;
end $$;
drop trigger if exists comments_bi on public.comments;
create trigger comments_bi before insert on public.comments
for each row execute function public.comments_before_insert();

-- التصويت للتحديثات القادمة (حد أقصى 3 أصوات لكل زائر)
create table if not exists public.update_votes (
  option_id text not null check (option_id ~ '^[a-z0-9-]{1,64}$'),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (option_id, user_id)
);
alter table public.update_votes enable row level security;
drop policy if exists votes_select_own on public.update_votes;
drop policy if exists votes_insert_own on public.update_votes;
drop policy if exists votes_delete_own on public.update_votes;
create policy votes_select_own on public.update_votes for select to authenticated using (user_id = auth.uid());
create policy votes_insert_own on public.update_votes for insert to authenticated with check (user_id = auth.uid());
create policy votes_delete_own on public.update_votes for delete to authenticated using (user_id = auth.uid());
grant select, insert, delete on public.update_votes to authenticated;
create or replace function public.vote_counts() returns table(option_id text, votes integer)
language sql stable security definer set search_path = public as $$
  select v.option_id, count(*)::int from public.update_votes v group by v.option_id
$$;
grant execute on function public.vote_counts() to anon, authenticated;
create or replace function public.votes_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.user_id := auth.uid();
  if (select count(*) from public.update_votes where user_id = new.user_id) >= 3 then raise exception 'max votes'; end if;
  return new;
end $$;
revoke execute on function public.votes_before_insert() from public, anon, authenticated;
drop trigger if exists votes_bi on public.update_votes;
create trigger votes_bi before insert on public.update_votes for each row execute function public.votes_before_insert();

-- ردود التعليقات (مستوى واحد) وعدّاد الإعجابات لكل المنشورات
alter table public.comments add column if not exists parent_id bigint references public.comments(id) on delete cascade;
create index if not exists comments_parent_idx on public.comments (parent_id);
create or replace function public.like_counts() returns table(post_id text, likes integer)
language sql stable security definer set search_path = public as $$
  select l.post_id, count(*)::int from public.post_likes l group by l.post_id
$$;
grant execute on function public.like_counts() to anon, authenticated;
-- (دالة comments_before_insert المحدّثة تتحقق من الأب وتجعل كل الردود تحت التعليق الأصلي)

-- الحسابات والإشعارات وإعجاب التعليقات (طُبّقت على المشروع عبر migration: profiles_comment_likes_notifications)
-- الجداول: profiles, comment_likes, notifications + عمود comments.reply_to + مجلد تخزين avatars بسياسات خاصة بكل عضو.

-- غرف المشاهدة والأصدقاء (طُبّقت على المشروع عبر migration: watch_rooms_and_friends)
-- الجداول: friendships, rooms, room_members, room_join_fails
-- الدوال: create_room, find_rooms, friend_rooms, join_room, leave_room, set_room_video, touch_room,
--         send_friend_request, respond_friend_request, list_friends, is_room_member, my_display_name
-- Realtime: سياستا room_channel_read / room_channel_write على realtime.messages (لا يدخل القناة إلا أعضاء الغرفة)

-- ملفات شخصية للجميع (طُبّقت عبر migration: profiles_for_everyone_owner_name_lock)
-- سياسة profiles_insert صارت: id = auth.uid() (تشمل الزائر المجهول)، واسم المالك يُفرض Doey في الـ trigger،
-- والدالة get_profiles تعيد علامة verified (حساب غير مجهول)، وسياسة رفع avatars لكل جلسة في مجلدها فقط.

-- علامة المالك وإدارة الغرف (طُبّقت عبر migration: owner_badge_room_manage)
-- owner_email() يحدد بريد المالك في مكان واحد، owner_user_id() لعلامة ★، rename_room/delete_room للمضيف،
-- وjoin_room يسمح للمضيف بالعودة لغرفته دون كلمة مرور.

-- ============================================================
-- الدردشات والغروبات وإرسال الصور والفيديوهات (تحديث الدردشات)
-- ============================================================
create table if not exists public.chat_groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  icon text not null default '💬',
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_group_members (
  group_id uuid not null references public.chat_groups(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  room_key text not null check (char_length(room_key) between 3 and 120),
  sender_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  sender_name text not null default '',
  body text not null default '',
  media_type text check (media_type is null or media_type in ('image', 'video')),
  media_url text,
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_room_idx on public.chat_messages (room_key, created_at);

alter table public.chat_groups enable row level security;
alter table public.chat_group_members enable row level security;
alter table public.chat_messages enable row level security;

drop policy if exists chat_groups_select on public.chat_groups;
create policy chat_groups_select on public.chat_groups for select to authenticated using (
  created_by = auth.uid() or exists (
    select 1 from public.chat_group_members m where m.group_id = id and m.user_id = auth.uid()
  )
);
drop policy if exists chat_groups_insert on public.chat_groups;
create policy chat_groups_insert on public.chat_groups for insert to authenticated with check (created_by = auth.uid());

drop policy if exists chat_group_members_select on public.chat_group_members;
create policy chat_group_members_select on public.chat_group_members for select to authenticated using (
  user_id = auth.uid() or exists (
    select 1 from public.chat_groups g where g.id = group_id and g.created_by = auth.uid()
  )
);
drop policy if exists chat_group_members_insert on public.chat_group_members;
create policy chat_group_members_insert on public.chat_group_members for insert to authenticated with check (
  user_id = auth.uid() or exists (
    select 1 from public.chat_groups g where g.id = group_id and g.created_by = auth.uid()
  )
);

drop policy if exists chat_messages_select on public.chat_messages;
create policy chat_messages_select on public.chat_messages for select to authenticated using (
  (room_key like 'dm:%' and room_key like '%' || auth.uid()::text || '%')
  or (room_key like 'grp:%' and exists (
    select 1 from public.chat_group_members m
    where 'grp:' || m.group_id::text = room_key and m.user_id = auth.uid()
  ))
);
drop policy if exists chat_messages_insert on public.chat_messages;
create policy chat_messages_insert on public.chat_messages for insert to authenticated with check (
  sender_id = auth.uid()
);
drop policy if exists chat_messages_delete on public.chat_messages;
create policy chat_messages_delete on public.chat_messages for delete to authenticated using (
  sender_id = auth.uid()
);

create or replace function public.create_chat_group(p_name text, p_icon text default '💬', p_members uuid[] default '{}')
returns uuid language plpgsql security definer set search_path = public as $$
declare
  gid uuid;
  uid uuid;
begin
  insert into public.chat_groups (name, icon, created_by)
  values (btrim(p_name), coalesce(nullif(btrim(p_icon), ''), '💬'), auth.uid())
  returning id into gid;

  insert into public.chat_group_members (group_id, user_id) values (gid, auth.uid()) on conflict do nothing;
  if p_members is not null then
    foreach uid in array p_members loop
      insert into public.chat_group_members (group_id, user_id) values (gid, uid) on conflict do nothing;
    end loop;
  end if;
  return gid;
end $$;
grant execute on function public.create_chat_group(text, text, uuid[]) to authenticated;

-- مجلد تخزين وسائط الدردشة (الصور والفيديوهات)
insert into storage.buckets (id, name, public) values ('chat-media', 'chat-media', true) on conflict (id) do nothing;
drop policy if exists chat_media_read on storage.objects;
create policy chat_media_read on storage.objects for select using (bucket_id = 'chat-media');
drop policy if exists chat_media_upload on storage.objects;
create policy chat_media_upload on storage.objects for insert to authenticated with check (
  bucket_id = 'chat-media' and (storage.foldername(name))[1] = auth.uid()::text
);

-- ============================================================
-- إعدادات الغروب: الصورة، الكنية، عرض الأعضاء، التعديل، الحذف والخروج
-- ============================================================
alter table public.chat_groups add column if not exists image_url text;
alter table public.chat_group_members add column if not exists nickname text not null default '';

-- دالة مساعدة لتجنب التكرار اللانهائي في سياسات RLS
create or replace function public.is_chat_group_member(p_group_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.chat_group_members m
    where m.group_id = p_group_id and m.user_id = auth.uid()
  ) or exists (
    select 1 from public.chat_groups g
    where g.id = p_group_id and g.created_by = auth.uid()
  );
$$;
grant execute on function public.is_chat_group_member(uuid) to authenticated;

-- سياسة قراءة الأعضاء: يمكن لكل عضو في الغروب رؤية بقية الأعضاء وعددهم
drop policy if exists chat_group_members_select on public.chat_group_members;
create policy chat_group_members_select on public.chat_group_members for select to authenticated using (
  public.is_chat_group_member(group_id)
);

-- تعديل الغروب وحذفه للمسؤول (صانع الغروب) فقط
drop policy if exists chat_groups_update on public.chat_groups;
create policy chat_groups_update on public.chat_groups for update to authenticated
  using (created_by = auth.uid())
  with check (created_by = auth.uid());

drop policy if exists chat_groups_delete on public.chat_groups;
create policy chat_groups_delete on public.chat_groups for delete to authenticated
  using (created_by = auth.uid());

-- تعديل العضوية (الكنية الشخصية) والخروج من الغروب
drop policy if exists chat_group_members_update on public.chat_group_members;
create policy chat_group_members_update on public.chat_group_members for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists chat_group_members_delete on public.chat_group_members;
create policy chat_group_members_delete on public.chat_group_members for delete to authenticated
  using (
    user_id = auth.uid() or exists (
      select 1 from public.chat_groups g where g.id = group_id and g.created_by = auth.uid()
    )
  );

-- تعديل اسم/أيقونة/صورة الغروب (صانع الغروب فقط)
create or replace function public.update_chat_group(
  p_group_id uuid,
  p_name text default null,
  p_icon text default null,
  p_image_url text default null,
  p_clear_image boolean default false
)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.chat_groups where id = p_group_id and created_by = auth.uid()) then
    raise exception 'not admin';
  end if;
  update public.chat_groups
  set
    name = case when p_name is not null and char_length(btrim(p_name)) between 1 and 40 then btrim(p_name) else name end,
    icon = case when p_icon is not null and char_length(btrim(p_icon)) > 0 then btrim(p_icon) else icon end,
    image_url = case when p_clear_image then null when p_image_url is not null then p_image_url else image_url end
  where id = p_group_id;
  return true;
end $$;
grant execute on function public.update_chat_group(uuid, text, text, text, boolean) to authenticated;

-- حذف الغروب مع جميع رسائله وأعضائه (صانع الغروب فقط)
create or replace function public.delete_chat_group(p_group_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.chat_groups where id = p_group_id and created_by = auth.uid()) then
    raise exception 'not admin';
  end if;
  delete from public.chat_messages where room_key = 'grp:' || p_group_id::text;
  delete from public.chat_groups where id = p_group_id;
  return true;
end $$;
grant execute on function public.delete_chat_group(uuid) to authenticated;

-- خروج العضو العادي من الغروب
create or replace function public.leave_chat_group(p_group_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.chat_groups where id = p_group_id and created_by = auth.uid()) then
    raise exception 'admin cannot leave';
  end if;
  delete from public.chat_group_members where group_id = p_group_id and user_id = auth.uid();
  return true;
end $$;
grant execute on function public.leave_chat_group(uuid) to authenticated;

-- تغيير كنية العضو داخل الغروب
create or replace function public.set_chat_group_nickname(p_group_id uuid, p_nickname text)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  clean text := left(btrim(coalesce(p_nickname, '')), 25);
begin
  if not public.is_chat_group_member(p_group_id) then
    raise exception 'not member';
  end if;
  update public.chat_group_members
  set nickname = clean
  where group_id = p_group_id and user_id = auth.uid();
  return true;
end $$;
grant execute on function public.set_chat_group_nickname(uuid, text) to authenticated;

-- جلب قائمة أعضاء الغروب مع الكنيات وصلاحية المسؤول
create or replace function public.get_chat_group_members(p_group_id uuid)
returns table(
  user_id uuid,
  display_name text,
  avatar_url text,
  nickname text,
  is_admin boolean,
  joined_at timestamptz
) language plpgsql stable security definer set search_path = public as $$
declare
  creator uuid;
begin
  if not public.is_chat_group_member(p_group_id) then
    return;
  end if;
  select created_by into creator from public.chat_groups where id = p_group_id;
  return query
    select
      m.user_id,
      coalesce(nullif(btrim(p.display_name), ''), 'عضو') as display_name,
      p.avatar_url,
      coalesce(m.nickname, '') as nickname,
      (m.user_id = creator) as is_admin,
      m.joined_at
    from public.chat_group_members m
    left join public.profiles p on p.id = m.user_id
    where m.group_id = p_group_id
    order by (m.user_id = creator) desc, m.joined_at asc;
end $$;
grant execute on function public.get_chat_group_members(uuid) to authenticated;

-- ============================================================
-- نشر المنشورات والمشاريع (للمالك فقط)
-- ============================================================
create table if not exists public.site_posts (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  source_label text not null default 'الموقع نفسه',
  source_url text,
  image_url text,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.site_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 60),
  description text not null check (char_length(btrim(description)) between 1 and 400),
  tag text not null default 'مشروع',
  link_url text,
  image_url text,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.site_posts enable row level security;
alter table public.site_projects enable row level security;

drop policy if exists site_posts_read on public.site_posts;
create policy site_posts_read on public.site_posts for select using (true);
drop policy if exists site_posts_insert_owner on public.site_posts;
create policy site_posts_insert_owner on public.site_posts for insert to authenticated with check (public.is_owner());
drop policy if exists site_posts_delete_owner on public.site_posts;
create policy site_posts_delete_owner on public.site_posts for delete to authenticated using (public.is_owner());

drop policy if exists site_projects_read on public.site_projects;
create policy site_projects_read on public.site_projects for select using (true);
drop policy if exists site_projects_insert_owner on public.site_projects;
create policy site_projects_insert_owner on public.site_projects for insert to authenticated with check (public.is_owner());
drop policy if exists site_projects_delete_owner on public.site_projects;
create policy site_projects_delete_owner on public.site_projects for delete to authenticated using (public.is_owner());

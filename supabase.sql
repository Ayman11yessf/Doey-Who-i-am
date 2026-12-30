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

-- الدردشات والمجموعات والوسائط (طُبّقت عبر migration: chats_dm_groups_media)
-- الجداول: chats, chat_members, messages — الدوال: open_dm, create_group, add_group_members, leave_chat, rename_group,
-- delete_group, mark_read, my_chats, chat_members_list — مخزن خاص chat-media (حتى 25MB) وسياسات Realtime لقنوات chat:<id>.

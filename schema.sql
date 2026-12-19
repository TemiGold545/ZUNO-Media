-- ZUNO Stage 1 schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'ZUNO member',
  username text not null unique,
  avatar_url text,
  bio text not null default '',
  created_at timestamptz not null default now(),
  constraint username_format check (username ~ '^[a-z0-9_]{3,24}$')
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  content text not null check (char_length(content) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id,user_id)
);

create index if not exists posts_created_at_idx on public.posts(created_at desc);
create index if not exists posts_user_id_idx on public.posts(user_id);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.likes enable row level security;

create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users create their own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update their own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Posts are viewable by everyone" on public.posts for select using (true);
create policy "Authenticated users create posts" on public.posts for insert with check (auth.uid() = user_id);
create policy "Authors can delete their posts" on public.posts for delete using (auth.uid() = user_id);

create policy "Likes are viewable by everyone" on public.likes for select using (true);
create policy "Users can like as themselves" on public.likes for insert with check (auth.uid() = user_id);
create policy "Users can remove their own likes" on public.likes for delete using (auth.uid() = user_id);

-- Create a profile automatically after Supabase Auth creates a user.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare
  chosen_username text;
begin
  chosen_username := lower(coalesce(new.raw_user_meta_data->>'username', 'user_' || substr(new.id::text,1,8)));
  chosen_username := regexp_replace(chosen_username, '[^a-z0-9_]', '', 'g');
  if length(chosen_username) < 3 then chosen_username := 'user_' || substr(new.id::text,1,8); end if;
  insert into public.profiles (id, display_name, username)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'display_name',''), 'ZUNO member'),
    chosen_username
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

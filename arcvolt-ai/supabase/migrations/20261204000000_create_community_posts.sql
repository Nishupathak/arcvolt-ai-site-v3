create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  author_name text not null check (char_length(trim(author_name)) between 1 and 60),
  content text not null check (char_length(trim(content)) between 1 and 3000),
  created_at timestamptz not null default now()
);

alter table public.community_posts enable row level security;

create policy "Community posts are publicly readable"
  on public.community_posts for select
  to anon, authenticated
  using (true);

create policy "Signed-in members can publish their own posts"
  on public.community_posts for insert
  to authenticated
  with check (auth.uid() = user_id);

grant select on public.community_posts to anon, authenticated;
grant insert on public.community_posts to authenticated;

create index if not exists community_posts_created_at_idx
  on public.community_posts (created_at desc);

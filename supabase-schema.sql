-- stack.dev — Supabase Schema
-- Run this in your Supabase project: SQL Editor → New query → paste → Run
-- -------------------------------------------------------------------------

-- 1. User project preferences (category / users / hosting)
create table if not exists user_projects (
  id          uuid default gen_random_uuid() primary key,
  user_id     uuid references auth.users on delete cascade not null,
  category    text not null default 'AI Agent SaaS',
  users       text not null default '10K',
  hosting     text not null default 'Cloud Serverless',
  updated_at  timestamptz default now(),
  unique (user_id)
);
alter table user_projects enable row level security;
create policy "Users manage own project" on user_projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2. Roadmap progress (which task IDs are checked per category)
create table if not exists roadmap_progress (
  id          uuid default gen_random_uuid() primary key,
  user_id     uuid references auth.users on delete cascade not null,
  category    text not null,
  task_ids    text[] default '{}',
  updated_at  timestamptz default now(),
  unique (user_id, category)
);
alter table roadmap_progress enable row level security;
create policy "Users manage own roadmap" on roadmap_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3. Chat messages
create table if not exists chat_messages (
  id               uuid default gen_random_uuid() primary key,
  user_id          uuid references auth.users on delete cascade not null,
  message_id       text not null,
  role             text not null check (role in ('user', 'bot', 'system')),
  text             text not null,
  timestamp        bigint not null,
  suggestions      text[] default '{}',
  cards_json       jsonb default '[]',
  context_category text,
  context_users    text,
  created_at       timestamptz default now(),
  unique (user_id, message_id)
);
alter table chat_messages enable row level security;
create policy "Users manage own chat" on chat_messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Indexes for performance
create index if not exists roadmap_progress_user_category on roadmap_progress (user_id, category);
create index if not exists chat_messages_user_time on chat_messages (user_id, timestamp);

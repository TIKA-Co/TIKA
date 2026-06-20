-- Run in Supabase SQL Editor (Dashboard -> SQL -> New query)

create table if not exists profiles (
  id text primary key,
  email text,
  first_name text,
  last_name text,
  image_url text,
  created_at timestamptz default now()
);

alter table notes add column if not exists user_id text;

create index if not exists notes_user_id_idx on notes (user_id);

-- Optional: enforce ownership once existing rows are backfilled or removed
-- alter table notes alter column user_id set not null;

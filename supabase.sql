create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  attending boolean not null,
  guests int not null default 1 check (guests between 0 and 10),
  message text check (char_length(message) <= 500),
  created_at timestamptz not null default now()
);

alter table public.rsvps enable row level security;

-- Anyone can submit an RSVP; nobody can read them publicly.
create policy "anon can insert rsvps" on public.rsvps
  for insert to anon with check (true);

-- View responses in Supabase Dashboard -> Table Editor (service role).

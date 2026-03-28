-- PhysLab Database Schema

-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  school_name text,
  grade int,
  created_at timestamptz default now()
);

-- Enable RLS
alter table profiles enable row level security;

-- Users can read/update their own profile
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Experiment progress table
create table experiment_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  experiment_id text not null,
  completed boolean default false,
  score int default 0,
  attempts int default 0,
  last_accessed_at timestamptz default now(),
  unique(user_id, experiment_id)
);

-- Enable RLS
alter table experiment_progress enable row level security;

-- Users can manage their own progress
create policy "Users can view own progress"
  on experiment_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on experiment_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on experiment_progress for update
  using (auth.uid() = user_id);

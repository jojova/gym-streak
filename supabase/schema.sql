-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ─────────────────────────────────────────
-- USERS (managed by Supabase Auth)
-- We just need a profiles table that mirrors auth.users
-- ─────────────────────────────────────────
create table profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  username    text,
  avatar_url  text,
  weight_unit text not null default 'kg' check (weight_unit in ('kg', 'lbs')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- EXERCISE LIBRARY
-- Global exercises (is_custom = false) are seeded by us
-- User created exercises have is_custom = true and a created_by
-- ─────────────────────────────────────────
create table exercises (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    text not null check (category in (
                'chest', 'back', 'shoulders', 'biceps', 'triceps',
                'forearms', 'legs', 'glutes', 'core', 'cardio', 'other'
              )),
  equipment   text check (equipment in (
                'barbell', 'dumbbell', 'machine', 'cable',
                'bodyweight', 'kettlebell', 'band', 'other'
              )),
  notes       text,
  is_custom   boolean not null default false,
  created_by  uuid references profiles(id) on delete set null,
  created_at  timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- ROUTINES
-- A routine is a named workout plan (e.g. "4 Day Push Pull Legs")
-- is_template = true means it's a pre-built one visible to all users
-- ─────────────────────────────────────────
create table routines (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references profiles(id) on delete cascade,
  name        text not null,
  description text,
  is_template boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- ROUTINE DAYS
-- Each day in a routine (e.g. Day 1 — Chest & Triceps)
-- ─────────────────────────────────────────
create table routine_days (
  id           uuid primary key default gen_random_uuid(),
  routine_id   uuid not null references routines(id) on delete cascade,
  day_number   int not null,
  name         text not null,
  created_at   timestamptz not null default now(),
  unique (routine_id, day_number)
);

-- ─────────────────────────────────────────
-- ROUTINE DAY EXERCISES
-- Which exercises are in each day, with defaults
-- ─────────────────────────────────────────
create table routine_day_exercises (
  id              uuid primary key default gen_random_uuid(),
  routine_day_id  uuid not null references routine_days(id) on delete cascade,
  exercise_id     uuid not null references exercises(id) on delete cascade,
  order_index     int not null,
  default_sets    int not null default 3,
  default_reps    int not null default 10,
  default_weight  numeric(6,2),
  created_at      timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- WORKOUT SESSIONS
-- A single day's workout log
-- ─────────────────────────────────────────
create table workout_sessions (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references profiles(id) on delete cascade,
  routine_day_id  uuid references routine_days(id) on delete set null,
  date            date not null,
  started_at      timestamptz,
  ended_at        timestamptz,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- SESSION EXERCISES
-- Which exercises were done in a session
-- ─────────────────────────────────────────
create table session_exercises (
  id           uuid primary key default gen_random_uuid(),
  session_id   uuid not null references workout_sessions(id) on delete cascade,
  exercise_id  uuid not null references exercises(id) on delete cascade,
  order_index  int not null,
  notes        text,
  created_at   timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- SESSION SETS
-- Individual sets within each session exercise
-- ─────────────────────────────────────────
create table session_sets (
  id                   uuid primary key default gen_random_uuid(),
  session_exercise_id  uuid not null references session_exercises(id) on delete cascade,
  set_number           int not null,
  reps                 int,
  weight               numeric(6,2),
  is_completed         boolean not null default false,
  completed_at         timestamptz,
  created_at           timestamptz not null default now()
);

-- ─────────────────────────────────────────
-- PERSONAL RECORDS
-- Auto-maintained, one row per user per exercise
-- ─────────────────────────────────────────
create table personal_records (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null references profiles(id) on delete cascade,
  exercise_id          uuid not null references exercises(id) on delete cascade,
  best_weight          numeric(6,2),
  best_reps            int,
  best_volume          numeric(8,2),
  achieved_at          timestamptz not null,
  session_set_id       uuid references session_sets(id) on delete set null,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  unique (user_id, exercise_id)
);

-- ─────────────────────────────────────────
-- GRANTS
-- anon: read-only access to public/template data
-- authenticated: full access (RLS policies enforce row-level restrictions)
-- ─────────────────────────────────────────
grant select on exercises to anon;
grant select on routines to anon;
grant select on routine_days to anon;
grant select on routine_day_exercises to anon;

grant select, insert, update, delete on exercises to authenticated;
grant select, insert, update, delete on routines to authenticated;
grant select, insert, update, delete on routine_days to authenticated;
grant select, insert, update, delete on routine_day_exercises to authenticated;
grant all on workout_sessions to authenticated;
grant all on session_exercises to authenticated;
grant all on session_sets to authenticated;
grant all on personal_records to authenticated;
grant all on profiles to authenticated;

-- ─────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────
alter table profiles enable row level security;
alter table exercises enable row level security;
alter table routines enable row level security;
alter table routine_days enable row level security;
alter table routine_day_exercises enable row level security;
alter table workout_sessions enable row level security;
alter table session_exercises enable row level security;
alter table session_sets enable row level security;
alter table personal_records enable row level security;

-- Profiles: users can only read/write their own
create policy "profiles: own row" on profiles
  for all using (auth.uid() = id);

-- Exercises: global ones readable by all (including guests), custom ones by owner only
create policy "exercises: read" on exercises
  for select using (is_custom = false or created_by = auth.uid());

create policy "exercises: insert own" on exercises
  for insert with check (created_by = auth.uid());

create policy "exercises: update own" on exercises
  for update using (created_by = auth.uid());

create policy "exercises: delete own" on exercises
  for delete using (created_by = auth.uid());

-- Routines: templates readable by all, own routines by owner only
create policy "routines: read" on routines
  for select using (is_template = true or user_id = auth.uid());

create policy "routines: insert" on routines
  for insert with check (user_id = auth.uid());

create policy "routines: update" on routines
  for update using (user_id = auth.uid());

create policy "routines: delete" on routines
  for delete using (user_id = auth.uid());

-- Routine days: readable if parent routine is a template or owned by user
create policy "routine_days: read" on routine_days
  for select using (
    exists (
      select 1 from routines r
      where r.id = routine_id
      and (r.is_template = true or r.user_id = auth.uid())
    )
  );

create policy "routine_days: write" on routine_days
  for all using (
    exists (
      select 1 from routines r
      where r.id = routine_id
      and r.user_id = auth.uid()
    )
  );

-- Routine day exercises: readable if parent routine is a template or owned by user
create policy "routine_day_exercises: read" on routine_day_exercises
  for select using (
    exists (
      select 1 from routine_days rd
      join routines r on r.id = rd.routine_id
      where rd.id = routine_day_id
      and (r.is_template = true or r.user_id = auth.uid())
    )
  );

create policy "routine_day_exercises: write" on routine_day_exercises
  for all using (
    exists (
      select 1 from routine_days rd
      join routines r on r.id = rd.routine_id
      where rd.id = routine_day_id
      and r.user_id = auth.uid()
    )
  );

-- Sessions and below: strictly own rows only, never public
create policy "workout_sessions: own" on workout_sessions
  for all using (user_id = auth.uid());

create policy "session_exercises: own" on session_exercises
  for all using (
    exists (
      select 1 from workout_sessions ws
      where ws.id = session_id
      and ws.user_id = auth.uid()
    )
  );

create policy "session_sets: own" on session_sets
  for all using (
    exists (
      select 1 from session_exercises se
      join workout_sessions ws on ws.id = se.session_id
      where se.id = session_exercise_id
      and ws.user_id = auth.uid()
    )
  );

create policy "personal_records: own" on personal_records
  for all using (user_id = auth.uid());

-- ─────────────────────────────────────────
-- AUTO CREATE PROFILE ON SIGNUP
-- ─────────────────────────────────────────
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, weight_unit)
  values (new.id, 'kg')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ─────────────────────────────────────────
-- AUTO UPDATE updated_at
-- ─────────────────────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on profiles
  for each row execute function update_updated_at();

create trigger routines_updated_at
  before update on routines
  for each row execute function update_updated_at();

create trigger workout_sessions_updated_at
  before update on workout_sessions
  for each row execute function update_updated_at();

create trigger personal_records_updated_at
  before update on personal_records
  for each row execute function update_updated_at();
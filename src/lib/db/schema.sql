-- ============================================================================
-- ORVOX · Postgres schema (Neon-ready)
-- Mirrors src/lib/data/types.ts. Apply with:
--   psql "$DATABASE_URL" -f src/lib/db/schema.sql
-- The repo layer (src/lib/repo.ts) can read from these tables unchanged.
-- ============================================================================

create type track as enum ('debate', 'pitch', 'speaking', 'oped');
create type accent as enum ('yellow', 'teal', 'rose', 'stage');
create type event_status as enum ('open', 'closing-soon', 'live', 'upcoming', 'closed');
create type event_mode as enum ('Online', 'On-site', 'Hybrid');
create type standing_status as enum ('champion', 'advanced', 'eliminated');
create type registration_status as enum ('confirmed', 'waitlist');
create type round_status as enum ('assigned', 'scoring', 'submitted');

create table events (
  id                     text primary key,
  slug                   text unique not null,
  title                  text not null,
  subtitle               text not null,
  season                 text not null,
  track                  track not null,
  accent                 accent not null,
  status                 event_status not null default 'open',
  format                 text not null,
  mode                   event_mode not null,
  venue                  text not null,
  city                   text not null,
  start_date             timestamptz not null,
  end_date               timestamptz not null,
  registration_deadline  timestamptz not null,
  eligibility            text not null,
  seats_total            integer not null check (seats_total >= 0),
  seats_filled           integer not null default 0 check (seats_filled >= 0),
  prize_pool             integer,
  hero_stat_value        text not null,
  hero_stat_label        text not null,
  summary                text not null,
  about                  text[] not null default '{}',
  rules                  text[] not null default '{}',
  eligibility_details    text[] not null default '{}',
  contact_name           text not null,
  contact_role           text not null,
  contact_email          text not null,
  tags                   text[] not null default '{}',
  created_at             timestamptz not null default now()
);

create table schedule_rounds (
  id         bigint generated always as identity primary key,
  event_id   text not null references events(id) on delete cascade,
  position   integer not null,
  label      text not null,
  date       timestamptz not null,
  detail     text not null
);
create index on schedule_rounds (event_id, position);

create table resources (
  id          text primary key,
  slug        text unique not null,
  title       text not null,
  type        text not null,
  track       track not null,
  accent      accent not null,
  description text not null,
  author      text not null,
  minutes     integer not null,
  updated_at  timestamptz not null,
  featured    boolean not null default false
);

create table result_sets (
  id          bigint generated always as identity primary key,
  event_slug  text not null,
  event_title text not null,
  season      text not null,
  round_label text not null,
  decided_at  timestamptz not null,
  motion      text not null
);

create table standings (
  id            bigint generated always as identity primary key,
  result_set_id bigint not null references result_sets(id) on delete cascade,
  rank          integer not null,
  team          text not null,
  members       text[] not null default '{}',
  school        text not null,
  score         numeric(5,1) not null,
  status        standing_status not null
);

create table judge_notes (
  id            bigint generated always as identity primary key,
  result_set_id bigint not null references result_sets(id) on delete cascade,
  by_name       text not null,
  role          text not null,
  points        text[] not null default '{}'
);

create table accounts (
  id            text primary key,
  name          text not null,
  handle        text unique not null,
  school        text not null,
  city          text not null,
  joined_season text not null,
  avatar_accent accent not null,
  created_at    timestamptz not null default now()
);

create table registrations (
  id           bigint generated always as identity primary key,
  account_id   text not null references accounts(id) on delete cascade,
  event_slug   text not null,
  registered_at timestamptz not null default now(),
  status       registration_status not null default 'confirmed',
  -- registration form payload
  full_name    text not null,
  email        text not null,
  phone        text,
  school       text not null,
  category     text,
  motivation   text,
  unique (account_id, event_slug)
);

create table announcements (
  id         text primary key,
  account_id text references accounts(id) on delete cascade,
  type       text not null,
  title      text not null,
  body       text not null,
  date       timestamptz not null,
  href       text
);

create table judges (
  id            text primary key,
  name          text not null,
  handle        text unique not null,
  accreditation text not null,
  rounds_judged integer not null default 0
);

create table judge_rounds (
  id           text primary key,
  judge_id     text references judges(id) on delete set null,
  event_title  text not null,
  season       text not null,
  round_label  text not null,
  room         text not null,
  motion       text not null,
  starts_at    timestamptz not null,
  status       round_status not null default 'assigned',
  team_a_name  text not null,
  team_a_school text not null,
  team_b_name  text not null,
  team_b_school text not null
);

create table evaluations (
  id            bigint generated always as identity primary key,
  judge_round_id text not null references judge_rounds(id) on delete cascade,
  team          text not null,
  content       integer not null check (content between 1 and 5),
  style         integer not null check (style between 1 and 5),
  strategy      integer not null check (strategy between 1 and 5),
  impact        integer not null check (impact between 1 and 5),
  feedback      text,
  submitted_at  timestamptz not null default now()
);

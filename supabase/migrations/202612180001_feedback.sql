begin;
create schema portfolio_feedback;
revoke all on schema portfolio_feedback from public;

create table portfolio_feedback.entries (
  id uuid primary key default gen_random_uuid(),
  visitor text unique not null,
  revision uuid not null default gen_random_uuid(),
  rating smallint check (rating between 1 and 5),
  reaction text check (reaction in ('like', 'dislike')),
  name text check (length(name) between 1 and 60),
  comment text check (length(comment) between 1 and 500),
  status text not null default 'pending' check (status in ('pending','approved','hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (rating is not null or reaction is not null or comment is not null),
  check (comment is not null or (name is null and status = 'pending'))
);
create index on portfolio_feedback.entries (created_at desc, id);
create index on portfolio_feedback.entries (updated_at desc) where status='approved';

create table portfolio_feedback.limits (
  bucket text primary key,
  hits integer not null,
  expires timestamptz not null
);
create index on portfolio_feedback.limits (expires);
create table portfolio_feedback.sessions (
  digest text primary key,
  expires timestamptz not null
);
alter table portfolio_feedback.entries enable row level security;
alter table portfolio_feedback.sessions enable row level security;
alter table portfolio_feedback.limits enable row level security;
revoke all on all tables in schema portfolio_feedback from public;
-- No Data API grants. Server access is assigned in the second migration.
commit;

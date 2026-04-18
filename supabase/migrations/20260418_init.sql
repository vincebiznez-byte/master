create table if not exists profiles (
  id uuid primary key,
  full_name text,
  role text,
  company text,
  created_at timestamptz default now()
);

create table if not exists plans (
  id text primary key,
  name text not null,
  monthly_price_cents int not null,
  features jsonb not null default '[]'::jsonb
);

create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  plan_id text references plans(id),
  stripe_customer_id text,
  stripe_subscription_id text,
  status text not null default 'inactive',
  current_period_end timestamptz,
  created_at timestamptz default now()
);

create table if not exists modules (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  level text not null,
  duration_minutes int not null,
  is_locked boolean default false
);

create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid references modules(id) on delete cascade,
  title text not null,
  content text not null,
  objectives text[] default '{}',
  ap_scenario text,
  steps text[] default '{}',
  expected_output text,
  position int not null default 1
);

create table if not exists quizzes (
  id uuid primary key default gen_random_uuid(),
  module_id uuid references modules(id) on delete cascade,
  title text not null,
  passing_score int default 70,
  practical_task text
);

create table if not exists quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid references quizzes(id) on delete cascade,
  user_id uuid not null,
  score int not null,
  passed boolean generated always as (score >= 70) stored,
  attempted_at timestamptz default now()
);

create table if not exists lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  lesson_id uuid references lessons(id) on delete cascade,
  completed boolean default false,
  completed_at timestamptz,
  last_activity_at timestamptz default now()
);

create table if not exists module_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  module_id uuid references modules(id) on delete cascade,
  completion_percent int default 0,
  last_activity_at timestamptz default now()
);

create table if not exists certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  module_id uuid references modules(id),
  eligible boolean default false,
  issued_at timestamptz
);

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);

create table if not exists memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  user_id uuid not null,
  role text not null default 'member',
  created_at timestamptz default now()
);

create table if not exists activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  action text not null,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

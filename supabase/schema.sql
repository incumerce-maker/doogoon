-- ============================================================
-- 두근(Doogoon) — Supabase 스키마 + RLS
-- Supabase 대시보드 → SQL Editor 에 이 파일 전체를 붙여넣고 한 번 실행합니다.
-- 다시 실행해도 안전합니다(표·정책은 if not exists / drop policy if exists).
--
-- 규칙
--  · 모든 표는 RLS를 켜고, auth.uid() = user_id 인 행만 읽고 쓸 수 있습니다.
--  · 자식 표는 with check 에서 pet_id 가 내 반려동물인지까지 확인합니다.
--  · anon(비로그인) 역할에는 권한을 주지 않습니다 → 로그인 토큰이 없으면 아무 행도 안 보입니다.
--  · 보호자 이름·연락처는 저장하지 않습니다(병원 상호만 선택 저장).
-- ============================================================

create extension if not exists pgcrypto;

-- 주의: dg_owns_pet() 은 아직 만들어지지 않은 pets 표를 참조하므로,
-- 이 줄이 없으면 첫 실행에서 "relation public.pets does not exist" 로 실패합니다.
set check_function_bodies = off;

-- ------------------------------------------------------------
-- 공통 함수
-- ------------------------------------------------------------
create or replace function public.dg_touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 내 반려동물인지 확인. pets 의 RLS 때문에 남의 pet_id 는 보이지 않으므로 false 가 됩니다.
create or replace function public.dg_owns_pet(p uuid)
returns boolean
language sql
stable
as $$
  select p is null or exists (
    select 1 from public.pets where id = p and user_id = (select auth.uid())
  );
$$;

-- ------------------------------------------------------------
-- 1. pets — 반려동물 프로필
--    앱의 체험 모드 기본값(콩이: 강아지 15살 9kg, HCT/BUN/CREA 2026-12-07)을
--    그대로 옮길 수 있는 열을 둡니다. 검사 참고범위(lab_ranges)는 사용자가
--    검사지에 인쇄된 값으로 고친 값이라 프로필에 함께 보관합니다.
-- ------------------------------------------------------------
create table if not exists public.pets (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name         text not null check (char_length(name) between 1 and 40),
  species      text not null default 'dog' check (species in ('dog', 'cat')),
  breed        text check (char_length(breed) <= 60),
  birth_year   int  check (birth_year between 1980 and 2100),
  age_years    numeric(4, 1) check (age_years >= 0 and age_years <= 40),
  weight_kg    numeric(5, 2) check (weight_kg > 0 and weight_kg <= 120),
  hospital     text check (char_length(hospital) <= 80),
  skin_allergy boolean not null default false,
  lab_ranges   jsonb not null default '{}'::jsonb,
  memo         text check (char_length(memo) <= 2000),
  is_primary   boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  constraint pets_lab_ranges_object check (jsonb_typeof(lab_ranges) = 'object')
);

create unique index if not exists pets_one_primary_per_user
  on public.pets (user_id) where is_primary;
create index if not exists pets_user_idx on public.pets (user_id);

-- ------------------------------------------------------------
-- 2. symptom_logs — 증상 체크 기록 (하루 한 장)
--    checked_items: [{"g":"group id","i":옵션번호,"sev":0~3,"ko":"화면 문구"}]
--    triage_level: 0 초록(위험징후 확인 안 됨) / 1 호박 / 2 주황 / 3 빨강
-- ------------------------------------------------------------
create table if not exists public.symptom_logs (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  pet_id        uuid not null references public.pets (id) on delete cascade,
  logged_on     date not null default current_date,
  checked_items jsonb not null default '[]'::jsonb,
  triage_level  smallint check (triage_level between 0 and 3),
  note          text check (char_length(note) <= 1000),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint symptom_logs_day_unique unique (user_id, pet_id, logged_on),
  constraint symptom_logs_items_array check (jsonb_typeof(checked_items) = 'array')
);

create index if not exists symptom_logs_user_day_idx
  on public.symptom_logs (user_id, logged_on desc);

-- ------------------------------------------------------------
-- 3. lab_results — 혈액·소변·혈압 검사 수치 (검사일 한 장)
--    앱의 13개 항목(hct hgb bun crea sdma phos k alt nh3 glu plt cpl bp)을
--    열로 두고, 나중에 늘어나는 항목은 extra(jsonb)에 넣습니다.
--    notes: 검사지 메모. 참고범위는 앱이 만들지 않고 검사지 인쇄값을 씁니다.
-- ------------------------------------------------------------
create table if not exists public.lab_results (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  pet_id     uuid not null references public.pets (id) on delete cascade,
  tested_at  date not null default current_date,
  hct        numeric(5, 1),
  hgb        numeric(5, 1),
  bun        numeric(6, 1),
  crea       numeric(5, 2),
  sdma       numeric(5, 1),
  phos       numeric(5, 2),
  k          numeric(4, 2),
  alt        numeric(7, 1),
  nh3        numeric(6, 1),
  glu        numeric(6, 1),
  plt        numeric(6, 0),
  cpl        numeric(6, 1),
  bp         numeric(5, 0),
  extra      jsonb not null default '{}'::jsonb,
  notes      text check (char_length(notes) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lab_results_day_unique unique (user_id, pet_id, tested_at),
  constraint lab_results_extra_object check (jsonb_typeof(extra) = 'object')
);

create index if not exists lab_results_user_day_idx
  on public.lab_results (user_id, tested_at desc);

-- ------------------------------------------------------------
-- 4. notes — 진료실 질문 메모 / 체크인 기록 (앱의 "내 기록")
--    client_ref: 앱이 만든 기록 id(rc…)를 그대로 보관해 기기 간에 같은 행을 찾습니다.
-- ------------------------------------------------------------
create table if not exists public.notes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  pet_id     uuid references public.pets (id) on delete set null,
  client_ref text not null check (char_length(client_ref) between 1 and 64),
  noted_at   date not null default current_date,
  kind       text not null default '내원' check (char_length(kind) between 1 and 20),
  body       text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint notes_client_ref_unique unique (user_id, client_ref)
);

create index if not exists notes_user_day_idx on public.notes (user_id, noted_at desc);

-- ------------------------------------------------------------
-- updated_at 자동 갱신
-- ------------------------------------------------------------
drop trigger if exists pets_touch on public.pets;
create trigger pets_touch before update on public.pets
  for each row execute function public.dg_touch_updated_at();

drop trigger if exists symptom_logs_touch on public.symptom_logs;
create trigger symptom_logs_touch before update on public.symptom_logs
  for each row execute function public.dg_touch_updated_at();

drop trigger if exists lab_results_touch on public.lab_results;
create trigger lab_results_touch before update on public.lab_results
  for each row execute function public.dg_touch_updated_at();

drop trigger if exists notes_touch on public.notes;
create trigger notes_touch before update on public.notes
  for each row execute function public.dg_touch_updated_at();

-- ------------------------------------------------------------
-- RLS — 행 수준 보안
--   using     : 어떤 행이 보이고/고칠 수 있는지
--   with check: 어떤 행을 넣거나 바꿀 수 있는지
--   (select auth.uid()) 로 감싸면 행마다 함수를 다시 부르지 않아 빠릅니다.
-- ------------------------------------------------------------
alter table public.pets          enable row level security;
alter table public.symptom_logs  enable row level security;
alter table public.lab_results   enable row level security;
alter table public.notes         enable row level security;

-- pets -----------------------------------------------------------------
drop policy if exists "pets_own_select" on public.pets;
create policy "pets_own_select" on public.pets
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "pets_own_insert" on public.pets;
create policy "pets_own_insert" on public.pets
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "pets_own_update" on public.pets;
create policy "pets_own_update" on public.pets
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "pets_own_delete" on public.pets;
create policy "pets_own_delete" on public.pets
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- symptom_logs ---------------------------------------------------------
drop policy if exists "symptom_logs_own_select" on public.symptom_logs;
create policy "symptom_logs_own_select" on public.symptom_logs
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "symptom_logs_own_insert" on public.symptom_logs;
create policy "symptom_logs_own_insert" on public.symptom_logs
  for insert to authenticated
  with check ((select auth.uid()) = user_id and public.dg_owns_pet(pet_id));

drop policy if exists "symptom_logs_own_update" on public.symptom_logs;
create policy "symptom_logs_own_update" on public.symptom_logs
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id and public.dg_owns_pet(pet_id));

drop policy if exists "symptom_logs_own_delete" on public.symptom_logs;
create policy "symptom_logs_own_delete" on public.symptom_logs
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- lab_results ----------------------------------------------------------
drop policy if exists "lab_results_own_select" on public.lab_results;
create policy "lab_results_own_select" on public.lab_results
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "lab_results_own_insert" on public.lab_results;
create policy "lab_results_own_insert" on public.lab_results
  for insert to authenticated
  with check ((select auth.uid()) = user_id and public.dg_owns_pet(pet_id));

drop policy if exists "lab_results_own_update" on public.lab_results;
create policy "lab_results_own_update" on public.lab_results
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id and public.dg_owns_pet(pet_id));

drop policy if exists "lab_results_own_delete" on public.lab_results;
create policy "lab_results_own_delete" on public.lab_results
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- notes ----------------------------------------------------------------
drop policy if exists "notes_own_select" on public.notes;
create policy "notes_own_select" on public.notes
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "notes_own_insert" on public.notes;
create policy "notes_own_insert" on public.notes
  for insert to authenticated
  with check ((select auth.uid()) = user_id and public.dg_owns_pet(pet_id));

drop policy if exists "notes_own_update" on public.notes;
create policy "notes_own_update" on public.notes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id and public.dg_owns_pet(pet_id));

drop policy if exists "notes_own_delete" on public.notes;
create policy "notes_own_delete" on public.notes
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- ------------------------------------------------------------
-- 권한 — 로그인한 사용자(authenticated)만. 비로그인(anon)은 표 자체를 못 봅니다.
-- ------------------------------------------------------------
revoke all on public.pets, public.symptom_logs, public.lab_results, public.notes from anon;
grant select, insert, update, delete
  on public.pets, public.symptom_logs, public.lab_results, public.notes
  to authenticated;

-- ------------------------------------------------------------
-- 확인용: 실행 뒤 남은 정책을 봅니다. (표마다 4개 = 총 16개)
--   select tablename, policyname, cmd from pg_policies
--   where schemaname = 'public' order by tablename, cmd;
-- ------------------------------------------------------------
comment on table public.pets is '두근 — 반려동물 프로필. RLS: 본인 행만.';
comment on table public.symptom_logs is '두근 — 증상 체크 하루 기록(신호등 4단계). RLS: 본인 행만.';
comment on table public.lab_results is '두근 — 검사 수치(검사일 한 장). 참고범위는 검사지 인쇄값 기준. RLS: 본인 행만.';
comment on table public.notes is '두근 — 진료실 질문 메모/체크인 기록. RLS: 본인 행만.';

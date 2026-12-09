-- Compass School — leadlar bazasi
-- Supabase → SQL Editor → shu faylni to'liq joylab "Run" bosing.

-- 1) Leadlar jadvali
create table if not exists public.leads (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),

  parent_name  text not null check (char_length(parent_name) between 2 and 80),
  city         text not null check (char_length(city) between 2 and 60),
  child_name   text          check (child_name is null or char_length(child_name) <= 80),
  child_age    int  not null check (child_age between 5 and 17),
  grade        text not null check (grade in ('3','4','5','6','7','boshqa')),
  english      text not null check (english in ('Boshlang‘ich','O‘rta','Yaxshi','Bilmayman')),
  format       text not null check (format in ('Offlayn','Onlayn','Farqi yo‘q')),
  source       text          check (source is null or char_length(source) <= 40),
  phone        text not null check (phone ~ '^\+998[0-9]{9}$'),
  comment      text          check (comment is null or char_length(comment) <= 500),

  -- admin uchun maydonlar
  status       text not null default 'yangi'
               check (status in ('yangi','bog‘lanildi','testga yozildi','o‘qishga yozildi','rad etdi')),
  admin_note   text          check (admin_note is null or char_length(admin_note) <= 1000),
  updated_at   timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx     on public.leads (status);

-- updated_at avtomatik yangilansin
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;

drop trigger if exists leads_touch on public.leads;
create trigger leads_touch before update on public.leads
for each row execute function public.touch_updated_at();

-- 2) Adminlar ro'yxati (faqat shu yerdagi foydalanuvchilar leadlarni ko'radi)
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- 3) Xavfsizlik (Row Level Security)
alter table public.leads  enable row level security;
alter table public.admins enable row level security;

-- Saytdagi forma (anonim mijoz) faqat YANGI lead qo'sha oladi, o'qiy olmaydi.
-- Status va izohni mijoz o'zi belgilay olmaydi.
drop policy if exists "public can insert leads" on public.leads;
create policy "public can insert leads" on public.leads
  for insert to anon, authenticated
  with check (status = 'yangi' and admin_note is null);

-- Faqat adminlar ko'radi, tahrirlaydi, o'chiradi
drop policy if exists "admins read leads"   on public.leads;
drop policy if exists "admins update leads" on public.leads;
drop policy if exists "admins delete leads" on public.leads;
create policy "admins read leads"   on public.leads for select to authenticated using (public.is_admin());
create policy "admins update leads" on public.leads for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins delete leads" on public.leads for delete to authenticated using (public.is_admin());

drop policy if exists "admin sees self" on public.admins;
create policy "admin sees self" on public.admins for select to authenticated using (user_id = auth.uid());

-- Ustunlar darajasida ham cheklaymiz: anonim faqat forma maydonlarini yoza oladi
revoke all on public.leads from anon;
grant insert (parent_name, city, child_name, child_age, grade, english, format, source, phone, comment)
  on public.leads to anon;
grant select, insert, update, delete on public.leads to authenticated;

-- 4) Yangi leadlar admin panelda darhol chiqishi uchun (realtime)
do $$ begin
  alter publication supabase_realtime add table public.leads;
exception when duplicate_object then null; end $$;

-- 5) ADMIN QO'SHISH:
--   a) Supabase → Authentication → Users → "Add user" → email + parol (Auto confirm)
--   b) Keyin shu so'rovni o'z emailingiz bilan ishga tushiring:
-- insert into public.admins (user_id)
--   select id from auth.users where email = 'admin@compass.uz';

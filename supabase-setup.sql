-- Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 100),
  mobile text not null check (char_length(mobile) between 8 and 18),
  email text,
  company text,
  project_type text not null,
  budget text,
  requirements text not null check (char_length(requirements) between 1 and 4000),
  status text not null default 'New' check (status in ('New','Contacted','In Progress','Completed','Archived')),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;

-- Visitors can submit enquiries, but cannot read, update, or delete them.
drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries" on public.enquiries
  for insert to anon, authenticated with check (true);

-- Only the portfolio owner's authenticated account can view and manage enquiries.
drop policy if exists "Owner can view enquiries" on public.enquiries;
create policy "Owner can view enquiries" on public.enquiries
  for select to authenticated
  using ((auth.jwt() ->> 'email') = 'Akpgy10@gmail.com');

drop policy if exists "Owner can update enquiries" on public.enquiries;
create policy "Owner can update enquiries" on public.enquiries
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'Akpgy10@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'Akpgy10@gmail.com');

drop policy if exists "Owner can delete enquiries" on public.enquiries;
create policy "Owner can delete enquiries" on public.enquiries
  for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'Akpgy10@gmail.com');

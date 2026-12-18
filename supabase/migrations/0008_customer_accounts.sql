-- Ballia News: customer accounts in the app (sign-in is optional).
-- Run once in Supabase > SQL Editor. Safe to run more than once.

-- Saved stories. A customer can only see, add and remove their own rows.
create table if not exists public.saved_news (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  news_id uuid not null references public.news(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, news_id)
);
alter table public.saved_news enable row level security;

drop policy if exists "own saved: read" on public.saved_news;
create policy "own saved: read" on public.saved_news for select to authenticated using (user_id = auth.uid());

drop policy if exists "own saved: add" on public.saved_news;
create policy "own saved: add" on public.saved_news for insert to authenticated
  with check (user_id = auth.uid() and (select count(*) from public.saved_news s where s.user_id = auth.uid()) < 500);

drop policy if exists "own saved: remove" on public.saved_news;
create policy "own saved: remove" on public.saved_news for delete to authenticated using (user_id = auth.uid());

revoke all on public.saved_news from anon, authenticated;
grant select, insert, delete on public.saved_news to authenticated;

-- "Delete my account" (Google Play requires this for apps with accounts).
-- Removes the signed-in customer and, through the cascade, their saved stories.
-- Team accounts (admin / editor) cannot be deleted this way.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if exists (select 1 from public.profiles where id = auth.uid()) then
    raise exception 'team accounts are managed by the administrator';
  end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

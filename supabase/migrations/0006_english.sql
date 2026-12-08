-- Ballia News: English version of each story (run once in Supabase > SQL Editor).
-- Empty for older stories until they are translated; the site then shows the Hindi text.
alter table public.news
  add column if not exists headline_en text,
  add column if not exists summary_en text,
  add column if not exists content_en text;

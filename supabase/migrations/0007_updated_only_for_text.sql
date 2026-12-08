-- Ballia News: "Updated" time changes only when the Hindi story text changes.
-- Before, every change (new picture, English translation) set it, so stories looked corrected.
-- Run once in Supabase > SQL Editor. Safe to run more than once.
create or replace function public.news_before_write() returns trigger
language plpgsql as $$
begin
  if tg_op = 'INSERT'
     or new.headline is distinct from old.headline
     or new.summary is distinct from old.summary
     or new.content is distinct from old.content then
    new.updated_at := now();
  end if;
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  if new.status = 'published' and new.review_status = 'held' then
    new.review_status := 'published';
    new.hold_reason := null;
  end if;
  if new.is_breaking and (tg_op = 'INSERT' or not old.is_breaking) then
    new.breaking_set_at := now();
  end if;
  if not new.is_breaking then new.breaking_set_at := null; end if;
  if new.is_featured and (tg_op = 'INSERT' or not old.is_featured) then
    new.featured_at := now();
  end if;
  if not new.is_featured then new.featured_at := null; end if;
  return new;
end $$;

-- Repair automatic stories whose text was never edited (only pictures or translations changed).
-- The one auto story whose headline was corrected by hand keeps its "Updated" time.
update public.news set updated_at = published_at
  where is_auto and published_at is not null
    and updated_at > published_at + interval '5 minutes'
    and id <> '1a124ab3-dda9-46fc-a297-ff04dd5edd2e';

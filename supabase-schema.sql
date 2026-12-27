-- ============================================================
-- XƏBƏR SAYTI — SUPABASE SXEMİ
-- Bunu Supabase Dashboard -> SQL Editor -> New query bölməsinə
-- tam şəkildə yapışdırıb "Run" düyməsinə bas.
-- ============================================================

-- 1) Əsas cədvəl
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  category text not null,
  source text,
  image_url text,
  image_urls text[] not null default '{}'::text[],
  video_url text,
  is_featured boolean not null default false,
  is_breaking boolean not null default false,
  views integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_category_idx on articles (category);
create index if not exists articles_created_idx on articles (created_at desc);
create index if not exists articles_views_idx on articles (views desc);

-- Mövcud layihələrdə cədvəl artıq yaradılıbsa video sütununu əlavə et.
alter table articles add column if not exists video_url text;
alter table articles add column if not exists is_breaking boolean not null default false;
alter table articles add column if not exists image_urls text[] not null default '{}'::text[];

-- Existing malformed slugs are normalized before the constraint is applied.
update public.articles
set slug = (
  left(
    regexp_replace(
      regexp_replace(lower(coalesce(slug, title, 'xeber')), '[^a-z0-9]+', '-', 'g'),
      '^-+|-+$',
      '',
      'g'
    ),
    145
  ) || '-' || left(id::text, 8)
)
where slug is null
   or char_length(slug) > 160
   or slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$';

alter table articles drop constraint if exists articles_slug_format_check;
alter table articles add constraint articles_slug_format_check
  check (
    char_length(slug) between 1 and 160
    and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
  );

create or replace function public.normalize_article_slug()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  normalized text;
begin
  if new.slug is not null
     and char_length(new.slug) <= 160
     and new.slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    return new;
  end if;

  normalized := regexp_replace(
    lower(coalesce(new.slug, new.title, 'xeber')),
    '[^a-z0-9]+',
    '-',
    'g'
  );
  normalized := regexp_replace(normalized, '^-+|-+$', '', 'g');

  if normalized = '' then
    normalized := 'xeber';
  end if;

  new.slug := left(normalized, 151) || '-' || left(new.id::text, 8);
  return new;
end;
$$;

drop trigger if exists trg_articles_normalize_slug on articles;
create trigger trg_articles_normalize_slug
  before insert or update of slug on articles
  for each row execute function public.normalize_article_slug();

create table if not exists advertisements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text,
  link_url text,
  advertiser_name text,
  description text,
  position text not null default 'top',
  start_date timestamptz,
  end_date timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists advertisements_active_idx
  on advertisements (is_active, created_at desc);

-- 2) Axtarış üçün tam mətn indeksi
create index if not exists articles_search_idx on articles
  using gin (
    to_tsvector(
      'simple',
      title || ' ' ||
      coalesce(excerpt, '') || ' ' ||
      coalesce(source, '') || ' ' ||
      content
    )
  );

-- 3) updated_at avtomatik yenilənsin
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_articles_updated_at on articles;
create trigger trg_articles_updated_at
  before update on articles
  for each row execute function set_updated_at();

drop trigger if exists trg_advertisements_updated_at on advertisements;
create trigger trg_advertisements_updated_at
  before update on advertisements
  for each row execute function set_updated_at();

-- 4) Baxış sayını təhlükəsiz artırmaq üçün funksiya
create or replace function public.increment_views(article_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.articles set views = views + 1 where id = article_id;
end;
$$;

revoke all on function public.increment_views(uuid) from public, anon, authenticated;
grant execute on function public.increment_views(uuid) to service_role;

create or replace function public.search_articles(
  search_term text,
  result_limit integer default 100
)
returns setof public.articles
language sql
stable
security invoker
set search_path = ''
as $$
  select articles.*
  from public.articles
  where to_tsvector(
    'simple',
    coalesce(articles.title, '') || ' ' ||
    coalesce(articles.excerpt, '') || ' ' ||
    coalesce(articles.source, '') || ' ' ||
    coalesce(articles.content, '')
  ) @@ plainto_tsquery('simple', coalesce(search_term, ''))
  order by ts_rank(
    to_tsvector(
      'simple',
      coalesce(articles.title, '') || ' ' ||
      coalesce(articles.excerpt, '') || ' ' ||
      coalesce(articles.source, '') || ' ' ||
      coalesce(articles.content, '')
    ),
    plainto_tsquery('simple', coalesce(search_term, ''))
  ) desc,
  articles.created_at desc
  limit greatest(1, least(coalesce(result_limit, 100), 100));
$$;

grant execute on function public.search_articles(text, integer) to anon, authenticated;

-- 5) Row Level Security
-- Admin email addresses are inserted manually in Supabase SQL Editor;
-- do not place them in client-side code or commit them to this file.
create table if not exists public.admin_users (
  email text primary key check (email = lower(btrim(email))),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create table if not exists public.admin_login_attempts (
  email text primary key references public.admin_users(email) on delete cascade,
  window_started_at timestamptz not null default now(),
  failure_count integer not null default 0 check (failure_count >= 0),
  last_attempt_at timestamptz not null default now(),
  last_notified_at timestamptz
);

alter table public.admin_login_attempts enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where email = lower(trim(coalesce(auth.jwt() ->> 'email', '')))
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create or replace function public.clear_admin_login_failures()
returns void
language sql
security definer
set search_path = ''
as $$
  update public.admin_login_attempts
    set window_started_at = now(),
        failure_count = 0,
        last_notified_at = null
    where email = lower(trim(coalesce(auth.jwt() ->> 'email', '')))
      and exists (
        select 1
        from public.admin_users
        where email = lower(trim(coalesce(auth.jwt() ->> 'email', '')))
      );
$$;

revoke all on function public.clear_admin_login_failures() from public, anon;
grant execute on function public.clear_admin_login_failures() to authenticated;

create or replace function public.record_admin_login_failure(p_email text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_email text := lower(trim(coalesce(p_email, '')));
  attempt_row public.admin_login_attempts%rowtype;
begin
  if normalized_email = '' or not exists (
    select 1 from public.admin_users where email = normalized_email
  ) then
    return false;
  end if;

  insert into public.admin_login_attempts as existing_attempts (
    email,
    window_started_at,
    failure_count,
    last_attempt_at
  )
  values (normalized_email, now(), 1, now())
  on conflict (email) do update
    set window_started_at = case
          when existing_attempts.window_started_at <= now() - interval '15 minutes'
            then now()
          else existing_attempts.window_started_at
        end,
        failure_count = case
          when existing_attempts.window_started_at <= now() - interval '15 minutes'
            then 1
          else existing_attempts.failure_count + 1
        end,
        last_attempt_at = now()
  returning * into attempt_row;

  if attempt_row.failure_count < 3
    or (
      attempt_row.last_notified_at is not null
      and attempt_row.last_notified_at >= attempt_row.window_started_at
    ) then
    return false;
  end if;

  update public.admin_login_attempts
    set last_notified_at = now()
    where email = normalized_email;

  return true;
end;
$$;

revoke all on function public.record_admin_login_failure(text)
  from public, anon, authenticated;
grant execute on function public.record_admin_login_failure(text)
  to service_role;

create or replace function public.release_admin_login_alert(p_email text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.admin_login_attempts
    set last_notified_at = null
    where email = lower(trim(coalesce(p_email, '')));
$$;

revoke all on function public.release_admin_login_alert(text)
  from public, anon, authenticated;
grant execute on function public.release_admin_login_alert(text)
  to service_role;

alter table articles enable row level security;

-- Hər kəs oxuya bilsin (sayt ictimaidir)
drop policy if exists "Public read access" on articles;
create policy "Public read access" on articles
  for select using (true);

-- Yalnız daxil olmuş (admin) istifadəçi əlavə/redaktə/silmə edə bilsin
drop policy if exists "Authenticated insert" on articles;
create policy "Authenticated insert" on articles
  for insert to authenticated with check (public.is_admin());

drop policy if exists "Authenticated update" on articles;
create policy "Authenticated update" on articles
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Authenticated delete" on articles;
create policy "Authenticated delete" on articles
  for delete to authenticated using (public.is_admin());

alter table advertisements enable row level security;

drop policy if exists "Public advertisement read" on advertisements;
create policy "Public advertisement read" on advertisements
  for select using (true);

drop policy if exists "Authenticated advertisement insert" on advertisements;
create policy "Authenticated advertisement insert" on advertisements
  for insert to authenticated with check (public.is_admin());

drop policy if exists "Authenticated advertisement update" on advertisements;
create policy "Authenticated advertisement update" on advertisements
  for update to authenticated using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Authenticated advertisement delete" on advertisements;
create policy "Authenticated advertisement delete" on advertisements
  for delete to authenticated using (public.is_admin());

-- ============================================================
-- ŞƏKİL YÜKLƏMƏ ÜÇÜN STORAGE BUCKET
-- Bu hissəni SQL Editor-da yox, Dashboard -> Storage bölməsində
-- əl ilə edəcəksən (README.md-də izah olunub), amma bucket
-- yaradıldıqdan sonra aşağıdakı policy-ləri buradan işə sala bilərsən:
-- ============================================================

-- Bucket-ları public yarat. Mövcud bucket-lar dəyişdirilmir.
insert into storage.buckets (id, name, public)
values
  ('xeber-sekiller', 'xeber-sekiller', true),
  ('xeber-videolari', 'xeber-videolari', true),
  ('gallery-images', 'gallery-images', true),
  ('advertisements', 'advertisements', true)
on conflict (id) do nothing;

-- Bucket adları: xeber-sekiller və xeber-videolari

drop policy if exists "Public image read" on storage.objects;
create policy "Public image read" on storage.objects
  for select using (bucket_id = 'xeber-sekiller');

drop policy if exists "Authenticated image upload" on storage.objects;
create policy "Authenticated image upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'xeber-sekiller' and public.is_admin());

drop policy if exists "Authenticated image delete" on storage.objects;
create policy "Authenticated image delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'xeber-sekiller' and public.is_admin());

drop policy if exists "Public video read" on storage.objects;
create policy "Public video read" on storage.objects
  for select using (bucket_id = 'xeber-videolari');

drop policy if exists "Authenticated video upload" on storage.objects;
create policy "Authenticated video upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'xeber-videolari' and public.is_admin());

drop policy if exists "Authenticated video delete" on storage.objects;
create policy "Authenticated video delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'xeber-videolari' and public.is_admin());

drop policy if exists "Public gallery read" on storage.objects;
create policy "Public gallery read" on storage.objects
  for select using (bucket_id = 'gallery-images');

drop policy if exists "Authenticated gallery upload" on storage.objects;
create policy "Authenticated gallery upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'gallery-images' and public.is_admin());

drop policy if exists "Authenticated gallery delete" on storage.objects;
create policy "Authenticated gallery delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'gallery-images' and public.is_admin());

drop policy if exists "Public advertisement image read" on storage.objects;
create policy "Public advertisement image read" on storage.objects
  for select using (bucket_id = 'advertisements');

drop policy if exists "Authenticated advertisement image upload" on storage.objects;
create policy "Authenticated advertisement image upload" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'advertisements' and public.is_admin());

drop policy if exists "Authenticated advertisement image delete" on storage.objects;
create policy "Authenticated advertisement image delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'advertisements' and public.is_admin());

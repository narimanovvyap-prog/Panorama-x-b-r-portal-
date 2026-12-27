import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import { supabase } from '@/lib/supabaseClient';

export const revalidate = 60;

const PAGE_SIZE = 24;

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const requestedPage = Number.parseInt(params?.page || '1', 10);
  const page =
    Number.isFinite(requestedPage) && requestedPage > 1
      ? requestedPage
      : 1;

  return {
    title: page > 1 ? `Bütün xəbərlər — səhifə ${page}` : 'Bütün xəbərlər',
    description: 'PANORAMA XƏBƏR portalının bütün son xəbərləri.',
    alternates: {
      canonical: page > 1 ? `/xeberler?page=${page}` : '/xeberler',
    },
  };
}

export default async function AllNewsPage({ searchParams }) {
  const params = await searchParams;
  const requestedPage = Number.parseInt(params?.page || '1', 10);
  const safeRequestedPage =
    Number.isFinite(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const { count, error: countError } = await supabase
    .from('articles')
    .select('id', { count: 'exact', head: true });

  if (countError) {
    console.error('Xəbər sayı yüklənmədi:', countError);
    throw new Error('Xəbərlər yüklənmədi.');
  }

  const totalArticles = count || 0;
  const totalPages = Math.max(1, Math.ceil(totalArticles / PAGE_SIZE));
  const page = Math.min(safeRequestedPage, totalPages);

  const { data: articles, error } = await supabase
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  if (error) {
    console.error('Xəbərlər yüklənmədi:', error);
    throw new Error('Xəbərlər yüklənmədi.');
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue">
            PANORAMA XƏBƏR
          </p>
          <h1 className="font-serif text-2xl font-bold sm:text-3xl">
            Bütün xəbərlər
          </h1>
        </div>
        <p className="text-sm text-gray-500">
          {totalArticles} xəbər
        </p>
      </div>

      {articles?.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              variant="compact"
            />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-gray-500">
          Hazırda yayımlanmış xəbər yoxdur.
        </p>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Xəbər səhifələri"
          className="mt-8 flex items-center justify-center gap-4"
        >
          {page > 1 ? (
            <Link
              href={`/xeberler?page=${page - 1}`}
              className="rounded border border-gray-200 px-4 py-2 text-sm font-semibold text-ink hover:bg-gray-50"
            >
              ← Əvvəlki
            </Link>
          ) : (
            <span className="rounded border border-gray-100 px-4 py-2 text-sm text-gray-300">
              ← Əvvəlki
            </span>
          )}

          <span className="text-sm text-gray-500">
            {page} / {totalPages}
          </span>

          {page < totalPages ? (
            <Link
              href={`/xeberler?page=${page + 1}`}
              className="rounded border border-gray-200 px-4 py-2 text-sm font-semibold text-ink hover:bg-gray-50"
            >
              Növbəti →
            </Link>
          ) : (
            <span className="rounded border border-gray-100 px-4 py-2 text-sm text-gray-300">
              Növbəti →
            </span>
          )}
        </nav>
      )}
    </main>
  );
}

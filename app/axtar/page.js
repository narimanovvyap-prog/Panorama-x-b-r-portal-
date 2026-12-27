import { supabase } from '@/lib/supabaseClient';
import ArticleCard from '@/components/ArticleCard';
import { normalizeSearchQuery } from '@/lib/search';
import { escapePostgrestPattern } from '@/lib/search';

export const revalidate = 0;

export const metadata = {
  title: 'Xəbər axtarışı',
  robots: {
    index: false,
    follow: true,
  },
};

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const q = normalizeSearchQuery(params?.q);
  let articles = [];

  if (q) {
    let { data, error } = await supabase.rpc('search_articles', {
      search_term: q,
      result_limit: 100,
    });

    if (error) {
      const escapedQuery = escapePostgrestPattern(q);
      const fallback = await supabase
        .from('articles')
        .select('*')
        .or(
          `title.ilike.%${escapedQuery}%,excerpt.ilike.%${escapedQuery}%,content.ilike.%${escapedQuery}%,source.ilike.%${escapedQuery}%`,
        )
        .order('created_at', { ascending: false })
        .limit(100);

      data = fallback.data;
      error = fallback.error;
    }

    if (error) {
      console.error('Axtarış xətası:', error);
    }
    articles = data || [];
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="font-serif text-2xl font-semibold mb-2">Axtarış nəticələri</h1>
      <p className="text-sm text-gray-500 mb-6">
        "{q}" üçün {articles.length} nəticə tapıldı
      </p>

      {articles.length === 0 ? (
        <p className="text-gray-500 text-sm">Heç nə tapılmadı. Başqa açar sözlə cəhd et.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}

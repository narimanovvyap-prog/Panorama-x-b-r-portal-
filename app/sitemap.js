import { supabase } from '@/lib/supabaseClient';
import { CATEGORIES } from '@/lib/categories';

const SITE_URL = 'https://panoramaxeber.info.az';
const PAGE_SIZE = 1000;
const MAX_SITEMAP_URL_LENGTH = 2048;

export const revalidate = 3600;

export default async function sitemap() {
  const sitemapEntries = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'hourly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/xeberler`,
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/haqqimizda`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/elaqe`,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    ...CATEGORIES.map((category) => ({
      url: `${SITE_URL}/${category.slug}`,
      changeFrequency: 'hourly',
      priority: 0.8,
    })),
  ];

  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data: articles, error } = await supabase
      .from('articles')
      .select('slug,image_url,image_urls,created_at')
      .order('created_at', { ascending: false })
      .range(offset, offset + PAGE_SIZE - 1);

    if (error) {
      console.error('Sitemap xəbərləri yüklənmədi:', error);
      throw new Error('Sitemap yaradılmadı.');
    }

    for (const article of articles || []) {
      const articleUrl = `${SITE_URL}/article/${article.slug}`;

      if (articleUrl.length > MAX_SITEMAP_URL_LENGTH) {
        console.warn(
          'Sitemap URL is too long; article omitted:',
          article.slug.length
        );
        continue;
      }

      sitemapEntries.push({
        url: articleUrl,
        lastModified: article.created_at,
        changeFrequency: 'weekly',
        priority: 0.7,
        ...(article.image_url || article.image_urls?.length
          ? {
              images: [
                article.image_url,
                ...(article.image_urls || []),
              ].filter(Boolean),
            }
          : {}),
      });
    }

    if (!articles || articles.length < PAGE_SIZE) {
      break;
    }
  }

  return sitemapEntries;
}

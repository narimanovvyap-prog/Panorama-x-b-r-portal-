import { Source_Serif_4, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsTicker from '@/components/NewsTicker';

import { supabase } from '@/lib/supabaseClient';

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-source-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://panoramaxeber.info.az'),

  title: {
    default: 'PANORAMA — Xəbər Portalı',
    template: '%s | PANORAMA XƏBƏR',
  },

  description:
    'PANORAMA — Azərbaycandan və dünyadan ən son xəbərlər, gündəm, siyasət, iqtisadiyyat, cəmiyyət, dünya və idman xəbərləri.',

  applicationName: 'PANORAMA',

  keywords: [
    'Panorama',
    'Panorama Xəbər',
    'Azərbaycan xəbərləri',
    'son xəbərlər',
    'gündəm',
    'xəbər portalı',
    'Bakı xəbərləri',
    'Dünya xəbərləri',
    'Siyasət',
    'İqtisadiyyat',
    'İdman',
  ],

  authors: [
    {
      name: 'PANORAMA Xəbər Portalı',
    },
  ],

  creator: 'PANORAMA Xəbər Portalı',
  publisher: 'PANORAMA Xəbər Portalı',

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'PANORAMA — Xəbər Portalı',
    description:
      'Azərbaycandan və dünyadan ən son xəbərləri PANORAMA-da izləyin.',
    url: '/',
    siteName: 'PANORAMA',
    locale: 'az_AZ',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1600,
        height: 837,
        alt: 'PANORAMA — Xəbər Portalı',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'PANORAMA — Xəbər Portalı',
    description: 'Azərbaycandan və dünyadan ən son xəbərlər.',
    images: ['/og-image.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

async function getLatestNews() {
  const { data, error } = await supabase
    .from('articles')
    .select('id, title, slug, category, created_at, is_breaking')
    .order('created_at', {
      ascending: false,
    })
    .limit(12);

  if (error) {
    console.error('Son xəbərlər xətası:', error);
    return [];
  }

  return data || [];
}

export default async function RootLayout({ children }) {
  const latestNews = await getLatestNews();

  return (
    <html
      lang="az"
      className={`${sourceSerif4.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans bg-bg text-ink">
        <Header />

        {latestNews.length > 0 && (
          <NewsTicker articles={latestNews} />
        )}

        <main className="min-h-screen">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
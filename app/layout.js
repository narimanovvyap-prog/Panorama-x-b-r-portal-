import './globals.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsTicker from '@/components/NewsTicker';
import Snowfall from '@/components/Snowfall';

import { supabase } from '@/lib/supabaseClient';

export const metadata = {
  metadataBase: new URL('https://panoramaxeber.info.az'),

  title: {
    default: 'Azərbaycan xəbərləri və son xəbərlər | PANORAMA',
    template: '%s | PANORAMA XƏBƏR',
  },

  description:
    'Azərbaycandan və dünyadan son xəbərlər, gündəm, siyasət, iqtisadiyyat, cəmiyyət, dünya və idman xəbərlərini PANORAMA Xəbər Portalında izləyin.',

  applicationName: 'PANORAMA',

  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },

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

  verification: {
    google: '63baN68_Mg0spahInFT7dUsk_pUNCdm0fCrtW8Te0zM',
  },

  openGraph: {
    title: 'Azərbaycan xəbərləri və son xəbərlər | PANORAMA',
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
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsMediaOrganization',
        '@id': 'https://panoramaxeber.info.az/#organization',
        name: 'PANORAMA Xəbər Portalı',
        url: 'https://panoramaxeber.info.az/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://panoramaxeber.info.az/icon.png',
        },
        email: 'panoramaxeber@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bakı',
          addressCountry: 'AZ',
        },
        sameAs: [
          'https://www.instagram.com/panoramaxeber',
          'https://www.facebook.com/profile.php?id=61594450214117',
          'https://t.me/panoramaxeberinfoaz',
          'https://x.com/panoramaxeber',
          'https://www.tiktok.com/@panoramaxeber',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://panoramaxeber.info.az/#website',
        url: 'https://panoramaxeber.info.az/',
        name: 'PANORAMA Xəbər Portalı',
        inLanguage: 'az',
        publisher: {
          '@id': 'https://panoramaxeber.info.az/#organization',
        },
      },
    ],
  };

  return (
    <html
      lang="az"
    >
      <body className="font-sans bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />

        <Header />

        {latestNews.length > 0 && (
          <NewsTicker articles={latestNews} />
        )}

        <main className="min-h-screen">{children}</main>

        <Footer />

        <Snowfall />
      </body>
    </html>
  );
}
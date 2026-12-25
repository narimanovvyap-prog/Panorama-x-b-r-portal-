'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CATEGORIES } from '@/lib/categories';

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/panoramaxeber',
  facebook: 'https://www.facebook.com/profile.php?id=61594450214117',
  telegram: 'https://t.me/panoramaxeberinfoaz',
  x: 'https://x.com/panoramaxeber?s=11',
  tiktok: 'https://www.tiktok.com/@panoramaxeber?_r=1&_t=ZS-9CRYszMzTPj',
};

// =====================================================
// SOSİAL İKONLAR
// =====================================================

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="2"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="1.2"
        fill="currentColor"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M21.7 3.3 18.5 20c-.2 1.2-.9 1.5-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.7l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.4 3c.9-.3 1.7.2 1.3.3Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M18.901 1.153h3.68L14.54 10.018 24 22.846h-7.406l-5.8-7.584-6.634 7.584H.477l8.597-9.856L0 1.153h7.594l5.243 6.932zm-1.29 19.435h2.039L6.486 3.292H4.298z"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 2.96 1.66 4.07 1.04 1.05 2.4 1.73 3.9 1.94v3.9c-1.4-.05-2.8-.4-4-1.04-.6-.29-1.18-.65-1.71-1.1l-.02 8.2c-.04 1.5-.57 2.93-1.56 4.06-1.64 1.94-4.36 2.58-6.7 1.61-2.34-.97-3.85-3.3-3.77-5.83.06-2.53 1.7-4.77 4.1-5.62.8-.3 1.66-.41 2.52-.31v4.05c-.9-.3-1.9-.15-2.66.4-.75.56-1.16 1.5-1.03 2.42.13.91.79 1.7 1.67 1.99.88.3 1.87.04 2.51-.64.44-.48.68-1.11.68-1.76V.02h.5z"
      />
    </svg>
  );
}


// =====================================================
// SOSİAL DÜYMƏ
// =====================================================

function SocialButton({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="
        w-9
        h-9
        rounded-full
        border
        border-gray-200
        bg-white
        text-[#172b4d]
        flex
        items-center
        justify-center
        hover:bg-[#172b4d]
        hover:text-white
        hover:border-[#172b4d]
        transition-all
        duration-200
        shadow-sm
      "
    >
      {children}
    </a>
  );
}

export default function Header() {
  const router = useRouter();

  const [q, setQ] = useState('');
  const [weather, setWeather] = useState(null);
  const [time, setTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  // =====================================================
  // CANLI SAAT
  // =====================================================

  useEffect(() => {
    function updateTime() {
      const now = new Date();

      setTime(
        now.toLocaleTimeString('az-AZ', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    }

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // =====================================================
  // BAKI HAVA
  // =====================================================

  useEffect(() => {
    async function getWeather() {
      try {
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=40.4093&longitude=49.8671&current=temperature_2m,weather_code&timezone=Asia%2FBaku',
          {
            cache: 'no-store',
          }
        );

        if (!response.ok) {
          throw new Error('Hava məlumatı alınmadı');
        }

        const data = await response.json();

        setWeather({
          temperature: Math.round(
            data.current.temperature_2m
          ),
          code: data.current.weather_code,
        });
      } catch (error) {
        console.error('Hava xətası:', error);
      }
    }

    getWeather();

    const interval = setInterval(
      getWeather,
      30 * 60 * 1000
    );

    return () => clearInterval(interval);
  }, []);

  // =====================================================
  // HAVA MƏLUMATI
  // =====================================================

  function getWeatherInfo(code) {
    if (code === 0) {
      return {
        icon: '☀️',
        text: 'Açıq hava',
      };
    }

    if (code === 1 || code === 2) {
      return {
        icon: '🌤️',
        text: 'Az buludlu',
      };
    }

    if (code === 3) {
      return {
        icon: '☁️',
        text: 'Buludlu',
      };
    }

    if (code === 45 || code === 48) {
      return {
        icon: '🌫️',
        text: 'Dumanlı',
      };
    }

    if (code >= 51 && code <= 57) {
      return {
        icon: '🌦️',
        text: 'Çiskin',
      };
    }

    if (code >= 61 && code <= 67) {
      return {
        icon: '🌧️',
        text: 'Yağışlı',
      };
    }

    if (code >= 71 && code <= 77) {
      return {
        icon: '❄️',
        text: 'Qarlı',
      };
    }

    if (code >= 80 && code <= 82) {
      return {
        icon: '🌦️',
        text: 'Yağışlı',
      };
    }

    if (code >= 95) {
      return {
        icon: '⛈️',
        text: 'Şimşəkli',
      };
    }

    return {
      icon: '🌤️',
      text: 'Hava',
    };
  }

  // =====================================================
  // AXTARIŞ
  // =====================================================

  function handleSearch(e) {
    e.preventDefault();

    if (q.trim()) {
      router.push(
        `/axtar?q=${encodeURIComponent(q.trim())}`
      );

      setMenuOpen(false);
    }
  }

  const weatherInfo = weather
    ? getWeatherInfo(weather.code)
    : null;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* =================================================
          YUXARI İNFORMASİYA XƏTTİ
      ================================================= */}

      <div className="hidden lg:block bg-[#111827] text-white">

        <div className="max-w-7xl mx-auto px-4">

          <div className="h-9 flex items-center justify-between text-[11px]">

            <div className="flex items-center gap-5 text-gray-300">

              <span>
                PANORAMA XƏBƏR PORTALI
              </span>

              <span className="text-gray-600">
                |
              </span>

              <span>
                Azərbaycandan və dünyadan ən son xəbərlər
              </span>

            </div>

            <div className="flex items-center gap-5">

              <span>
                Bakı
              </span>

              <span className="text-gray-500">
                {time || '--:--:--'}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          ƏSAS HEADER
      ================================================= */}

      <div className="bg-white">

        <div className="max-w-7xl mx-auto px-4">

          <div className="min-h-[92px] flex items-center justify-between gap-6">

            {/* =================================================
                LOGO
            ================================================= */}

            <Link
              href="/"
              className="flex items-center gap-3 group flex-none"
              onClick={() => setMenuOpen(false)}
            >

              <div className="relative w-12 h-12">

                <div className="absolute inset-[6px] rounded-full border border-[#2563eb]" />

                <svg
                  viewBox="0 0 48 48"
                  className="absolute inset-0 w-full h-full"
                  fill="none"
                >

                  <path
                    d="M9 27C13 27 15 19 19 19C23 19 25 29 29 29C33 29 35 20 39 20"
                    stroke="#2563eb"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <circle
                    cx="39"
                    cy="20"
                    r="2"
                    fill="#2563eb"
                  />

                </svg>

              </div>

              <div>

                <div className="text-[25px] md:text-[29px] font-black tracking-[-0.04em] text-[#111827] leading-none group-hover:text-[#2563eb] transition-colors">
                  PANORAMA
                </div>

                <div className="text-[9px] md:text-[10px] uppercase tracking-[0.28em] text-gray-400 mt-1">
                  XƏBƏR PORTALI
                </div>

              </div>

            </Link>

            {/* =================================================
                ORTA BLOK
            ================================================= */}

            <div className="hidden md:flex flex-1 justify-center">

              <div className="flex items-center gap-8">

                {/* HAVA */}

                <div className="flex items-center gap-3">

                  <div className="text-2xl">
                    {weatherInfo?.icon || '🌤️'}
                  </div>

                  <div>

                    <div className="text-[9px] uppercase tracking-widest text-gray-400">
                      Bakı
                    </div>

                    <div className="font-bold text-sm text-[#111827]">
                      {weather
                        ? `${weather.temperature}°C`
                        : '--°C'}
                    </div>

                  </div>

                </div>

                <div className="h-9 w-px bg-gray-200" />

                {/* SAAT */}

                <div>

                  <div className="text-[9px] uppercase tracking-widest text-gray-400">
                    İndi
                  </div>

                  <div className="font-mono font-bold text-sm text-[#111827]">
                    {time || '--:--:--'}
                  </div>

                </div>

              </div>

            </div>

            {/* =================================================
                SOSİAL + AXTARIŞ
            ================================================= */}

            <div className="flex items-center gap-3">

              {/* SOSİAL ŞƏBƏKƏLƏR */}

              <div className="hidden md:flex items-center gap-1.5">

                <SocialButton
                  href={SOCIAL_LINKS.instagram}
                  label="Instagram"
                >
                  <InstagramIcon />
                </SocialButton>

                <SocialButton
                  href={SOCIAL_LINKS.facebook}
                  label="Facebook"
                >
                  <FacebookIcon />
                </SocialButton>

                <SocialButton
                  href={SOCIAL_LINKS.telegram}
                  label="Telegram"
                >
                  <TelegramIcon />
                </SocialButton>

                <SocialButton
                  href={SOCIAL_LINKS.x}
                  label="X"
                >
                  <XIcon />
                </SocialButton>

                <SocialButton
                  href={SOCIAL_LINKS.tiktok}
                  label="TikTok"
                >
                  <TikTokIcon />
                </SocialButton>

              </div>

              {/* DESKTOP AXTARIŞ */}

              <form
                onSubmit={handleSearch}
                className="hidden lg:flex items-center border border-gray-200 rounded-full overflow-hidden h-10"
              >

                <input
                  value={q}
                  onChange={(e) =>
                    setQ(e.target.value)
                  }
                  placeholder="Xəbər axtar..."
                  className="w-44 px-4 text-sm outline-none bg-white"
                />

                <button
                  type="submit"
                  aria-label="Axtar"
                  className="w-10 h-10 flex items-center justify-center bg-[#172b4d] text-white hover:bg-[#2563eb] transition"
                >

                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >

                    <circle
                      cx="11"
                      cy="11"
                      r="7"
                    />

                    <path d="m20 20-4-4" />

                  </svg>

                </button>

              </form>

              {/* MOBİL MENYU */}

              <button
                type="button"
                onClick={() =>
                  setMenuOpen(!menuOpen)
                }
                className="lg:hidden w-10 h-10 border border-gray-200 flex items-center justify-center"
                aria-label="Menyu"
              >

                <div className="space-y-1">

                  <span className="block w-5 h-[2px] bg-[#172b4d]" />
                  <span className="block w-5 h-[2px] bg-[#172b4d]" />
                  <span className="block w-5 h-[2px] bg-[#172b4d]" />

                </div>

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          MOBİL SOSİAL İKONLAR
      ================================================= */}

      <div className="md:hidden flex items-center justify-center gap-2 py-3 border-t border-gray-100 bg-white">

        <SocialButton
          href={SOCIAL_LINKS.instagram}
          label="Instagram"
        >
          <InstagramIcon />
        </SocialButton>

        <SocialButton
          href={SOCIAL_LINKS.facebook}
          label="Facebook"
        >
          <FacebookIcon />
        </SocialButton>

        <SocialButton
          href={SOCIAL_LINKS.telegram}
          label="Telegram"
        >
          <TelegramIcon />
        </SocialButton>

        <SocialButton
          href={SOCIAL_LINKS.x}
          label="X"
        >
          <XIcon />
        </SocialButton>

        <SocialButton
          href={SOCIAL_LINKS.tiktok}
          label="TikTok"
        >
          <TikTokIcon />
        </SocialButton>

      </div>

      {/* =================================================
          ƏSAS MENYU
      ================================================= */}

      <nav className="bg-[#172b4d]">

        <div className="max-w-7xl mx-auto px-4">

          <div className="hidden lg:flex items-center h-12">

            <Link
              href="/"
              className="h-12 flex items-center px-4 text-white text-sm font-bold bg-[#2563eb] hover:bg-[#1d4ed8] transition"
            >
              Əsas səhifə
            </Link>

            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className="h-12 flex items-center px-4 text-gray-200 text-sm font-semibold hover:bg-white/10 hover:text-white transition"
              >
                {category.name}
              </Link>
            ))}

            <Link
              href="/xeberler"
              className="ml-auto text-gray-300 text-xs font-semibold hover:text-white transition"
            >
              Bütün xəbərlər →
            </Link>

          </div>

          {/* TABLET / MOBİL */}

          <div className="lg:hidden flex items-center h-11 overflow-x-auto">

            <Link
              href="/"
              className="text-white text-xs font-bold px-3 whitespace-nowrap"
            >
              Əsas
            </Link>

            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className="text-gray-300 text-xs font-semibold px-3 whitespace-nowrap"
              >
                {category.name}
              </Link>
            ))}

            <Link
              href="/xeberler"
              className="text-white text-xs font-bold px-3 whitespace-nowrap"
            >
              Bütün xəbərlər
            </Link>

          </div>

        </div>

      </nav>

      {/* =================================================
          MOBİL MENYU
      ================================================= */}

      {menuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg">

          <div className="max-w-7xl mx-auto px-4 py-4">

            {/* AXTARIŞ */}

            <form
              onSubmit={handleSearch}
              className="flex border border-gray-200 mb-4"
            >

              <input
                value={q}
                onChange={(e) =>
                  setQ(e.target.value)
                }
                placeholder="Xəbər axtar..."
                className="flex-1 min-w-0 px-4 py-3 text-sm outline-none"
              />

              <button
                type="submit"
                className="px-5 bg-[#172b4d] text-white text-sm font-semibold"
              >
                Axtar
              </button>

            </form>

            {/* KATEQORİYALAR */}

            <div className="grid grid-cols-2 gap-1">

              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="p-3 bg-gray-50 text-sm font-semibold text-[#172b4d]"
              >
                Əsas səhifə
              </Link>

              {CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/${category.slug}`}
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="p-3 bg-gray-50 text-sm font-semibold text-[#172b4d]"
                >
                  {category.name}
                </Link>
              ))}

            </div>

            {/* MOBİL HAVA */}

            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <span className="text-xl">
                  {weatherInfo?.icon || '🌤️'}
                </span>

                <div>

                  <div className="text-[9px] uppercase tracking-widest text-gray-400">
                    Bakı
                  </div>

                  <div className="font-bold text-sm">
                    {weather
                      ? `${weather.temperature}°C`
                      : '--°C'}
                  </div>

                </div>

              </div>

              <div className="text-right">

                <div className="text-[9px] uppercase tracking-widest text-gray-400">
                  Saat
                </div>

                <div className="font-mono font-bold text-sm">
                  {time || '--:--:--'}
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </header>
  );
}


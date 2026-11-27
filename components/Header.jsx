'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CATEGORIES } from '@/lib/categories';

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/panoramaxeber',
  facebook: 'https://www.facebook.com/profile.php?id=61594450214117',
  telegram: 'https://t.me/panoramaxeberinfoaz',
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
      className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
    >
      {children}
    </a>
  );
}

// =====================================================
// HAVA MƏLUMATI
// =====================================================

function getWeatherInfo(code) {
  if (code === 0) {
    return { icon: '☀️', text: 'Açıq hava' };
  }

  if ([1, 2].includes(code)) {
    return { icon: '🌤️', text: 'Az buludlu' };
  }

  if (code === 3) {
    return { icon: '☁️', text: 'Buludlu' };
  }

  if ([45, 48].includes(code)) {
    return { icon: '🌫️', text: 'Dumanlı' };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { icon: '🌦️', text: 'Çiskin' };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { icon: '🌧️', text: 'Yağışlı' };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { icon: '❄️', text: 'Qarlı' };
  }

  if ([95, 96, 99].includes(code)) {
    return { icon: '⛈️', text: 'Şimşəkli' };
  }

  return { icon: '🌤️', text: 'Hava məlumatı' };
}

// =====================================================
// HEADER
// =====================================================

export default function Header() {
  const router = useRouter();

  const [q, setQ] = useState('');
  const [weather, setWeather] = useState(null);
  const [time, setTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  // =====================================================
  // SAAT
  // =====================================================

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString('az-AZ', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // =====================================================
  // BAKI HAVA MƏLUMATI
  // =====================================================

  useEffect(() => {
    let mounted = true;

    const fetchWeather = async () => {
      try {
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=40.4093&longitude=49.8671&current=temperature_2m,weather_code&timezone=Asia%2FBaku'
        );

        if (!response.ok) {
          throw new Error('Hava məlumatı əldə edilmədi');
        }

        const data = await response.json();

        if (!mounted || !data.current) {
          return;
        }

        const info = getWeatherInfo(data.current.weather_code);

        setWeather({
          temperature: Math.round(data.current.temperature_2m),
          icon: info.icon,
          text: info.text,
        });
      } catch (error) {
        console.error('Hava məlumatı xətası:', error);
      }
    };

    fetchWeather();

    const interval = setInterval(fetchWeather, 30 * 60 * 1000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  // =====================================================
  // AXTARIŞ
  // =====================================================

  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = q.trim();

    if (!searchValue) {
      return;
    }

    setMenuOpen(false);

    router.push(`/axtar?q=${encodeURIComponent(searchValue)}`);
  };

  // =====================================================
  // MOBİL MENYU
  // =====================================================

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="w-full bg-white">

      {/* =====================================================
          YUXARI MƏLUMAT PANELİ
      ===================================================== */}

      <div className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs text-gray-600">

          <div className="flex items-center gap-3">
            <span className="font-semibold text-gray-700">
              PANORAMA
            </span>

            <span className="hidden sm:inline">
              Aktual xəbərlər və son hadisələr
            </span>
          </div>

          <div className="flex items-center gap-3">

            {weather && (
              <div className="flex items-center gap-1">
                <span>{weather.icon}</span>

                <span>
                  {weather.temperature}°C
                </span>

                <span className="hidden sm:inline">
                  {weather.text}
                </span>
              </div>
            )}

            {time && (
              <div className="font-semibold tabular-nums">
                {time}
              </div>
            )}

          </div>
        </div>
      </div>

      {/* =====================================================
          ƏSAS HEADER
      ===================================================== */}

      <div className="mx-auto max-w-6xl px-4">

        <div className="flex min-h-[105px] items-center justify-between gap-4">

          {/* LOGO */}

          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center"
          >
            <div className="flex flex-col leading-none">
              <span className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                PANORAMA
              </span>

              <span className="mt-1 text-[10px] font-semibold tracking-[3px] text-red-600 sm:text-xs">
                XƏBƏR PORTALI
              </span>
            </div>
          </Link>

          {/* ORTA HİSSƏ */}

          <div className="hidden flex-1 items-center justify-center lg:flex">

            {weather && (
              <div className="flex items-center gap-3 rounded-lg bg-gray-50 px-5 py-3">

                <span className="text-3xl">
                  {weather.icon}
                </span>

                <div>
                  <div className="text-lg font-bold text-gray-900">
                    {weather.temperature}°C
                  </div>

                  <div className="text-xs text-gray-500">
                    Bakı · {weather.text}
                  </div>
                </div>

                <div className="ml-4 border-l border-gray-200 pl-4">
                  <div className="text-lg font-bold text-gray-900">
                    {time || '--:--'}
                  </div>

                  <div className="text-xs text-gray-500">
                    Bakı vaxtı
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* SAĞ HİSSƏ */}

          <div className="hidden items-center gap-3 md:flex">

            <div className="flex items-center gap-2">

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

            </div>

          </div>

          {/* MOBİL DÜYMƏ */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition hover:bg-gray-100 md:hidden"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                width="23"
                height="23"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="23"
                height="23"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>

        </div>

        {/* =====================================================
            AXTARIŞ PANELİ
        ===================================================== */}

        <div className="hidden border-t border-gray-100 py-3 md:block">

          <div className="flex items-center justify-end">

            <form
              onSubmit={handleSearch}
              className="flex w-full max-w-sm items-center"
            >
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Xəbər axtar..."
                className="h-10 w-full rounded-l-lg border border-gray-200 px-3 text-sm outline-none transition focus:border-red-500"
              />

              <button
                type="submit"
                aria-label="Axtar"
                className="flex h-10 items-center justify-center rounded-r-lg bg-red-600 px-4 text-white transition hover:bg-red-700"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </button>

            </form>

          </div>

        </div>

        {/* =====================================================
            NAVİQASİYA
        ===================================================== */}

        <nav className="hidden border-y border-gray-200 md:block">

          <div className="flex items-center justify-between gap-2">

            <Link
              href="/"
              className="whitespace-nowrap border-b-2 border-transparent px-3 py-4 text-sm font-bold text-gray-800 transition hover:border-red-600 hover:text-red-600"
            >
              Ana səhifə
            </Link>

            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="whitespace-nowrap border-b-2 border-transparent px-2 py-4 text-sm font-semibold text-gray-700 transition hover:border-red-600 hover:text-red-600"
              >
                {category.name}
              </Link>
            ))}

          </div>

        </nav>

      </div>

      {/* =====================================================
          MOBİL MENYU
      ===================================================== */}

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white shadow-lg md:hidden">

          <div className="mx-auto max-w-6xl px-4 py-4">

            {/* MOBİL AXTARIŞ */}

            <form
              onSubmit={handleSearch}
              className="mb-4 flex w-full items-center"
            >
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Xəbər axtar..."
                className="h-11 w-full rounded-l-lg border border-gray-200 px-3 text-sm outline-none focus:border-red-500"
              />

              <button
                type="submit"
                className="flex h-11 items-center justify-center rounded-r-lg bg-red-600 px-4 text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </button>
            </form>

            {/* MOBİL HAVA MƏLUMATI */}

            {weather && (
              <div className="mb-4 flex items-center justify-between rounded-lg bg-gray-50 p-3">

                <div className="flex items-center gap-3">

                  <span className="text-2xl">
                    {weather.icon}
                  </span>

                  <div>
                    <div className="font-bold text-gray-900">
                      Bakı · {weather.temperature}°C
                    </div>

                    <div className="text-xs text-gray-500">
                      {weather.text}
                    </div>
                  </div>

                </div>

                <div className="font-bold text-gray-800">
                  {time || '--:--'}
                </div>

              </div>
            )}

            {/* MOBİL SOSİAL ŞƏBƏKƏLƏR */}

            <div className="mb-4 flex items-center gap-3">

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

            </div>

            <div className="border-t border-gray-100 pt-2">

              <Link
                href="/"
                onClick={closeMenu}
                className="block rounded-lg px-3 py-3 text-sm font-bold text-gray-800 transition hover:bg-gray-50 hover:text-red-600"
              >
                Ana səhifə
              </Link>

              {CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-red-600"
                >
                  {category.name}
                </Link>
              ))}

            </div>

          </div>

        </div>
      )}

    </header>
  );
}
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CATEGORIES } from '@/lib/categories';

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/panoramaxeber',
  facebook: 'https://www.facebook.com/profile.php?id=61594450214117',
  telegram: 'https://t.me/panoramaxeberinfoaz',
  whatsapp: 'https://wa.me/994553737900',
};

// =====================================================
// SOS─░AL ─░KONLAR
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

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1-.2.2-.6.7-.7.8-.1.1-.3.2-.5.1-1.5-.7-2.5-1.3-3.5-2.9-.3-.5.3-.4.8-1.3.1-.2.1-.3 0-.5-.1-.1-.5-1.2-.7-1.6-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.5.1-.7.3-.7.7-.9 1.6-.6 2.5.1.3.2.6.4.9.9 1.7 2.3 3.1 4.1 3.9.6.3 1.1.5 1.5.6.6.2 1.1.2 1.5.1.5-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.2-.2-.4-.3Z"
      />
    </svg>
  );
}

// =====================================================
// SOS─░AL D├£YM╞Å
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
          throw new Error('Hava m╔Ölumat─▒ al─▒nmad─▒');
        }

        const data = await response.json();

        setWeather({
          temperature: Math.round(
            data.current.temperature_2m
          ),
          code: data.current.weather_code,
        });
      } catch (error) {
        console.error('Hava x╔Ötas─▒:', error);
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
  // HAVA M╞ÅLUMATI
  // =====================================================

  function getWeatherInfo(code) {
    if (code === 0) {
      return {
        icon: 'ΓÿÇ∩╕Å',
        text: 'A├º─▒q hava',
      };
    }

    if (code === 1 || code === 2) {
      return {
        icon: '≡ƒîñ∩╕Å',
        text: 'Az buludlu',
      };
    }

    if (code === 3) {
      return {
        icon: 'Γÿü∩╕Å',
        text: 'Buludlu',
      };
    }

    if (code === 45 || code === 48) {
      return {
        icon: '≡ƒî½∩╕Å',
        text: 'Dumanl─▒',
      };
    }

    if (code >= 51 && code <= 57) {
      return {
        icon: '≡ƒîª∩╕Å',
        text: '├çiskin',
      };
    }

    if (code >= 61 && code <= 67) {
      return {
        icon: '≡ƒîº∩╕Å',
        text: 'Ya─ƒ─▒┼ƒl─▒',
      };
    }

    if (code >= 71 && code <= 77) {
      return {
        icon: 'Γ¥ä∩╕Å',
        text: 'Qarl─▒',
      };
    }

    if (code >= 80 && code <= 82) {
      return {
        icon: '≡ƒîª∩╕Å',
        text: 'Ya─ƒ─▒┼ƒl─▒',
      };
    }

    if (code >= 95) {
      return {
        icon: 'Γ¢ê∩╕Å',
        text: '┼₧im┼ƒ╔Ökli',
      };
    }

    return {
      icon: '≡ƒîñ∩╕Å',
      text: 'Hava',
    };
  }

  // =====================================================
  // AXTARI┼₧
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
          YUXARI ─░NFORMAS─░YA X╞ÅTT─░
      ================================================= */}

      <div className="hidden lg:block bg-[#111827] text-white">

        <div className="max-w-7xl mx-auto px-4">

          <div className="h-9 flex items-center justify-between text-[11px]">

            <div className="flex items-center gap-5 text-gray-300">

              <span>
                PANORAMA X╞ÅB╞ÅR PORTALI
              </span>

              <span className="text-gray-600">
                |
              </span>

              <span>
                Az╔Örbaycandan v╔Ö d├╝nyadan ╔Ön son x╔Öb╔Örl╔Ör
              </span>

            </div>

            <div className="flex items-center gap-5">

              <span>
                Bak─▒
              </span>

              <span className="text-gray-500">
                {time || '--:--:--'}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          ╞ÅSAS HEADER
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

                <div className="absolute inset-0 rounded-full border-[3px] border-[#172b4d]" />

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
                  X╞ÅB╞ÅR PORTALI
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
                    {weatherInfo?.icon || '≡ƒîñ∩╕Å'}
                  </div>

                  <div>

                    <div className="text-[9px] uppercase tracking-widest text-gray-400">
                      Bak─▒
                    </div>

                    <div className="font-bold text-sm text-[#111827]">
                      {weather
                        ? `${weather.temperature}┬░C`
                        : '--┬░C'}
                    </div>

                  </div>

                </div>

                <div className="h-9 w-px bg-gray-200" />

                {/* SAAT */}

                <div>

                  <div className="text-[9px] uppercase tracking-widest text-gray-400">
                    ─░ndi
                  </div>

                  <div className="font-mono font-bold text-sm text-[#111827]">
                    {time || '--:--:--'}
                  </div>

                </div>

              </div>

            </div>

            {/* =================================================
                SOS─░AL + AXTARI┼₧
            ================================================= */}

            <div className="flex items-center gap-3">

              {/* SOS─░AL ┼₧╞ÅB╞ÅK╞ÅL╞ÅR */}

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
                  href={SOCIAL_LINKS.whatsapp}
                  label="WhatsApp"
                >
                  <WhatsAppIcon />
                </SocialButton>

              </div>

              {/* DESKTOP AXTARI┼₧ */}

              <form
                onSubmit={handleSearch}
                className="hidden lg:flex items-center border border-gray-200 rounded-full overflow-hidden h-10"
              >

                <input
                  value={q}
                  onChange={(e) =>
                    setQ(e.target.value)
                  }
                  placeholder="X╔Öb╔Ör axtar..."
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

              {/* MOB─░L MENYU */}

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
          MOB─░L SOS─░AL ─░KONLAR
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
          href={SOCIAL_LINKS.whatsapp}
          label="WhatsApp"
        >
          <WhatsAppIcon />
        </SocialButton>

      </div>

      {/* =================================================
          ╞ÅSAS MENYU
      ================================================= */}

      <nav className="bg-[#172b4d]">

        <div className="max-w-7xl mx-auto px-4">

          <div className="hidden lg:flex items-center h-12">

            <Link
              href="/"
              className="h-12 flex items-center px-4 text-white text-sm font-bold bg-[#2563eb] hover:bg-[#1d4ed8] transition"
            >
              ╞Åsas s╔Öhif╔Ö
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
              href="/"
              className="ml-auto text-gray-300 text-xs font-semibold hover:text-white transition"
            >
              B├╝t├╝n x╔Öb╔Örl╔Ör ΓåÆ
            </Link>

          </div>

          {/* TABLET / MOB─░L */}

          <div className="lg:hidden flex items-center h-11 overflow-x-auto">

            <Link
              href="/"
              className="text-white text-xs font-bold px-3 whitespace-nowrap"
            >
              ╞Åsas
            </Link>

            {CATEGORIES.slice(0, 5).map(
              (category) => (
                <Link
                  key={category.slug}
                  href={`/${category.slug}`}
                  className="text-gray-300 text-xs font-semibold px-3 whitespace-nowrap"
                >
                  {category.name}
                </Link>
              )
            )}

          </div>

        </div>

      </nav>

      {/* =================================================
          MOB─░L MENYU
      ================================================= */}

      {menuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg">

          <div className="max-w-7xl mx-auto px-4 py-4">

            {/* AXTARI┼₧ */}

            <form
              onSubmit={handleSearch}
              className="flex border border-gray-200 mb-4"
            >

              <input
                value={q}
                onChange={(e) =>
                  setQ(e.target.value)
                }
                placeholder="X╔Öb╔Ör axtar..."
                className="flex-1 min-w-0 px-4 py-3 text-sm outline-none"
              />

              <button
                type="submit"
                className="px-5 bg-[#172b4d] text-white text-sm font-semibold"
              >
                Axtar
              </button>

            </form>

            {/* KATEQOR─░YALAR */}

            <div className="grid grid-cols-2 gap-1">

              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="p-3 bg-gray-50 text-sm font-semibold text-[#172b4d]"
              >
                ╞Åsas s╔Öhif╔Ö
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

            {/* MOB─░L HAVA */}

            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <span className="text-xl">
                  {weatherInfo?.icon || '≡ƒîñ∩╕Å'}
                </span>

                <div>

                  <div className="text-[9px] uppercase tracking-widest text-gray-400">
                    Bak─▒
                  </div>

                  <div className="font-bold text-sm">
                    {weather
                      ? `${weather.temperature}┬░C`
                      : '--┬░C'}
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

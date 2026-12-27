import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIES } from '@/lib/categories';

/* =========================================================
   SOSİAL İKONLAR
========================================================= */

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle
        cx="17.4"
        cy="6.7"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
    >
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.7-1.6h1.8V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.8v8h3.2Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
    >
      <path d="M21.4 4.6 18.2 20c-.2 1.1-.8 1.4-1.6.9l-4.5-3.3-2.2 2.1c-.2.2-.4.4-.8.4l.3-4.6 8.4-7.6c.4-.4-.1-.6-.6-.2L7 14.1 2.6 12.7c-1-.3-1-1 .2-1.5L20.1 4.4c.8-.3 1.5.2 1.3.2Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
    >
      <path d="M18.901 1.153h3.68L14.54 10.018 24 22.846h-7.406l-5.8-7.584-6.634 7.584H.477l8.597-9.856L0 1.153h7.594l5.243 6.932zm-1.29 19.435h2.039L6.486 3.292H4.298z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="currentColor"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 2.96 1.66 4.07 1.04 1.05 2.4 1.73 3.9 1.94v3.9c-1.4-.05-2.8-.4-4-1.04-.6-.29-1.18-.65-1.71-1.1l-.02 8.2c-.04 1.5-.57 2.93-1.56 4.06-1.64 1.94-4.36 2.58-6.7 1.61-2.34-.97-3.85-3.3-3.77-5.83.06-2.53 1.7-4.77 4.1-5.62.8-.3 1.66-.41 2.52-.31v4.05c-.9-.3-1.9-.15-2.66.4-.75.56-1.16 1.5-1.03 2.42.13.91.79 1.7 1.67 1.99.88.3 1.87.04 2.51-.64.44-.48.68-1.11.68-1.76V.02h.5z" />
    </svg>
  );
}


export default function Footer() {
  return (
    <footer className="mt-16 bg-[#0b1220] text-gray-300">

      {/* =====================================================
          ÜST HİSSƏ
      ===================================================== */}

      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

          {/* =================================================
              LOGO / HAQQIMIZDA
          ================================================= */}

          <div>

            <Link
              href="/"
              className="inline-flex items-center"
            >
              <Image
                src="/panorama-logo.png"
                alt="PANORAMA Xəbər Portalı"
                width={128}
                height={128}
                className="h-28 w-28 object-contain"
              />
            </Link>


            {/* Açıqlama */}

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Azərbaycandan və dünyadan ən son xəbərləri,
              mühüm hadisələri və gündəmdə olan məlumatları
              operativ şəkildə təqdim edirik.
            </p>


            {/* =================================================
                SOSİAL ŞƏBƏKƏLƏR
            ================================================= */}

            <div className="mt-6">

              <div className="mb-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-gray-600">
                Bizi izləyin
              </div>

              <div className="flex items-center gap-2">

                {/* Instagram */}

                <a
                  href="https://www.instagram.com/panoramaxeber"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-white/30 hover:bg-white hover:text-[#0b1220]"
                >
                  <InstagramIcon />
                </a>


                {/* Facebook */}

                <a
                  href="https://www.facebook.com/profile.php?id=61594450214117"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-white/30 hover:bg-white hover:text-[#0b1220]"
                >
                  <FacebookIcon />
                </a>


                {/* Telegram */}

                <a
                  href="https://t.me/panoramaxeberinfoaz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-white/30 hover:bg-white hover:text-[#0b1220]"
                >
                  <TelegramIcon />
                </a>

                {/* X */}

                <a
                  href="https://x.com/panoramaxeber?s=11"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-white/30 hover:bg-white hover:text-[#0b1220]"
                >
                  <XIcon />
                </a>

                {/* TikTok */}

                <a
                  href="https://www.tiktok.com/@panoramaxeber?_r=1&_t=ZS-9CRYszMzTPj"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-white/30 hover:bg-white hover:text-[#0b1220]"
                >
                  <TikTokIcon />
                </a>

              </div>

            </div>

          </div>


          {/* =================================================
              KATEQORİYALAR
          ================================================= */}

          <div>

            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              Kateqoriyalar
            </h3>

            <ul className="space-y-3">

              {CATEGORIES.slice(0, 6).map((category) => (

                <li key={category.slug}>

                  <Link
                    href={`/${category.slug}`}
                    className="inline-block text-sm text-gray-400 transition-all hover:translate-x-1 hover:text-white"
                  >
                    {category.name}
                  </Link>

                </li>

              ))}

            </ul>

          </div>


          {/* =================================================
              FAYDALI KEÇİDLƏR
          ================================================= */}

          <div>

            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              Faydalı keçidlər
            </h3>

            <ul className="space-y-3">

              <li>

                <Link
                  href="/"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Əsas səhifə
                </Link>

              </li>


              <li>

                <Link
                  href="/haqqimizda"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Haqqımızda
                </Link>

              </li>


              <li>

                <Link
                  href="/elaqe"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Əlaqə
                </Link>

              </li>


              <li>

                <Link
                  href="/"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Son xəbərlər
                </Link>

              </li>

            </ul>

          </div>


          {/* =================================================
              ƏLAQƏ
          ================================================= */}

          <div>

            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              Əlaqə
            </h3>


            <div className="space-y-4">

              {/* Ünvan */}

              <div className="flex gap-3">

                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white/5 text-xs">
                  📍
                </span>

                <div>

                  <div className="text-[9px] uppercase tracking-widest text-gray-600">
                    Ünvan
                  </div>

                  <div className="mt-1 text-sm text-gray-400">
                    Bakı, Azərbaycan
                  </div>

                </div>

              </div>


              {/* E-poçt */}

              <div className="flex gap-3">

                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white/5 text-xs">
                  @
                </span>

                <div className="min-w-0">

                  <div className="text-[9px] uppercase tracking-widest text-gray-600">
                    E-poçt
                  </div>

                  <a
                    href="mailto:panoramaxeber@gmail.com"
                    className="mt-1 block break-all text-sm text-gray-400 transition hover:text-white"
                  >
                    panoramaxeber@gmail.com
                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* =====================================================
            REDAKSİYA MƏLUMATLARI
        ===================================================== */}

        <div className="border-t border-white/10 py-7">

          <div className="grid gap-6 md:grid-cols-2">

            {/* Redaksiya */}

            <div>

              <div className="mb-2 text-[9px] uppercase tracking-[0.2em] text-gray-600">
                Redaksiya
              </div>

              <p className="text-sm text-gray-400">

                <span className="font-semibold text-gray-300">
                  Təsisçi və baş redaktor:
                </span>{' '}

                Aydan Əliyeva

              </p>

            </div>


            {/* Reklam */}

            <div className="md:text-right">

              <div className="mb-2 text-[9px] uppercase tracking-[0.2em] text-gray-600">
                Reklam
              </div>

              <p className="text-sm text-gray-400">
                Saytımızda reklam yerləşdirmək üçün
                bizimlə əlaqə saxlaya bilərsiniz.
              </p>

            </div>

          </div>

        </div>


        {/* =====================================================
            HÜQUQİ / ALT HİSSƏ
        ===================================================== */}

        <div className="border-t border-white/10 py-5">

          <div className="flex flex-col items-center justify-between gap-3 md:flex-row">

            <p className="text-center text-[11px] text-gray-600 md:text-left">
              © 2026 PANORAMA Xəbər Portalı. Bütün hüquqlar qorunur.
            </p>

            <p className="text-center text-[11px] text-gray-600">
              Materiallardan istifadə zamanı mənbəyə istinad edilməlidir.
            </p>

          </div>

        </div>


        {/* =====================================================
            ALT YAZI
        ===================================================== */}

        <div className="border-t border-white/5 py-5 text-center">

          <span className="text-[9px] uppercase tracking-[0.35em] text-gray-700">
            PANORAMA · XƏBƏR · GÜNDƏM · AZƏRBAYCAN
          </span>

        </div>

      </div>

    </footer>
  );
}



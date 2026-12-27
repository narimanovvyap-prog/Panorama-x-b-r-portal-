'use client';

export default function ErrorPage({ reset }) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="font-serif text-2xl font-bold">Səhifə yüklənmədi</h1>
      <p className="mt-3 text-sm text-gray-500">
        Texniki xəta baş verdi. Bir az sonra yenidən cəhd edin.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded bg-[#172b4d] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Yenidən yoxla
      </button>
    </div>
  );
}

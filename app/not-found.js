import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="font-serif text-4xl font-bold">404</h1>
      <p className="mt-3 text-sm text-gray-500">Səhifə tapılmadı.</p>
      <Link
        href="/"
        className="mt-6 rounded bg-[#172b4d] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Əsas səhifə
      </Link>
    </div>
  );
}

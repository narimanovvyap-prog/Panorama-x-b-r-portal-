'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

export default function AdminResetPasswordPage() {
  const [hasSession, setHasSession] = useState(false);
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (active && (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN')) {
        setHasSession(Boolean(session));
        setReady(true);
      }
    });

    supabase.auth
      .getSession()
      .then(({ data: { session }, error: sessionError }) => {
        if (!active) return;
        if (sessionError) {
          console.error('Password reset session check failed:', sessionError);
          setError('Bərpa linkini yoxlamaq mümkün olmadı.');
        }
        setHasSession(Boolean(session));
        setReady(true);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (password.length < 12) {
      setError('Yeni şifrə ən azı 12 simvoldan ibarət olmalıdır.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Şifrələr uyğun gəlmir.');
      return;
    }

    setSaving(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        console.error('Admin password update failed:', updateError);
        setError('Şifrə yenilənə bilmədi. Bərpa linkinin qüvvədə olduğunu yoxlayın.');
        return;
      }

      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        console.error('Sign-out after password reset failed:', signOutError);
      }
      setHasSession(false);
      setSuccess(true);
    } catch (updateError) {
      console.error('Admin password update failed:', updateError);
      setError('Şifrə yenilənə bilmədi. Bir az sonra yenidən cəhd edin.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm px-6 py-16">
      <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
        <h1 className="mb-2 font-serif text-2xl font-semibold">
          {success ? 'Şifrə yeniləndi' : 'Yeni şifrə təyin et'}
        </h1>

        {success ? (
          <>
            <p className="mb-5 text-sm text-gray-600">
              Yeni şifrənizlə admin panelə daxil ola bilərsiniz.
            </p>
            <Link
              href="/admin"
              className="inline-block rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink2"
            >
              Admin girişinə qayıt
            </Link>
          </>
        ) : !ready ? (
          <p className="text-sm text-gray-600">Bərpa linki yoxlanılır...</p>
        ) : !hasSession ? (
          <>
            <p className="mb-5 text-sm text-gray-600">
              Link yanlışdır və ya müddəti bitib. Yeni bərpa linki istəyin.
            </p>
            <Link
              href="/admin"
              className="text-sm text-ink underline underline-offset-2"
            >
              Admin girişinə qayıt
            </Link>
          </>
        ) : (
          <>
            <p className="mb-5 text-sm text-gray-600">
              Təhlükəsizliyiniz üçün ən azı 12 simvolluq yeni şifrə seçin.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <label htmlFor="new-password" className="sr-only">
                Yeni şifrə
              </label>
              <input
                id="new-password"
                type="password"
                required
                minLength={12}
                autoComplete="new-password"
                placeholder="Yeni şifrə"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded-sm border border-line px-3 py-2 text-sm"
              />
              <label htmlFor="confirm-password" className="sr-only">
                Yeni şifrənin təkrarı
              </label>
              <input
                id="confirm-password"
                type="password"
                required
                minLength={12}
                autoComplete="new-password"
                placeholder="Yeni şifrənin təkrarı"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="rounded-sm border border-line px-3 py-2 text-sm"
              />
              {error && <p className="text-xs text-crimson">{error}</p>}
              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-ink py-2 text-sm font-semibold text-white hover:bg-ink2 disabled:opacity-50"
              >
                {saving ? 'Yenilənir...' : 'Şifrəni yenilə'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

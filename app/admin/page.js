'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [view, setView] = useState('login');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);

    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (loginError) {
        setError('Daxil olmaq mümkün olmadı. E-poçt və ya şifrəni yoxlayın.');
        try {
          const response = await fetch('/api/admin-login-alert', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email.trim() }),
          });
          if (!response.ok) {
            console.error('Admin login alert request failed:', response.status);
          }
        } catch (alertError) {
          console.error('Admin login alert request failed:', alertError);
        }
        return;
      }

      const { data: isAdmin, error: permissionError } =
        await supabase.rpc('is_admin');

      if (permissionError) {
        console.error('Admin permission check failed:', permissionError);
        await supabase.auth.signOut();
        setError('Admin təhlükəsizlik sazlaması tamamlanmayıb.');
        return;
      }

      if (!isAdmin) {
        await supabase.auth.signOut();
        setError('Daxil olmaq mümkün olmadı. E-poçt və ya şifrəni yoxlayın.');
        return;
      }

      const { error: clearFailuresError } = await supabase.rpc(
        'clear_admin_login_failures',
      );
      if (clearFailuresError) {
        console.error('Could not clear admin login failures:', clearFailuresError);
        await supabase.auth.signOut();
        setError('Admin təhlükəsizlik sazlaması tamamlanmayıb.');
        return;
      }

      router.replace('/admin/dashboard');
      router.refresh();
    } catch (loginError) {
      console.error('Admin sign-in failed:', loginError);
      setError('Giriş yoxlanarkən xəta baş verdi. Bir az sonra yenidən cəhd edin.');
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordReset(event) {
    event.preventDefault();
    setError('');
    setNotice('');

    if (!email.trim()) {
      setError('Bərpa linki üçün e-poçt ünvanınızı daxil edin.');
      return;
    }

    setLoading(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/admin/reset-password`,
        },
      );

      if (resetError) {
        console.error('Admin password reset request failed:', resetError);
        setError('Bərpa linki göndərilə bilmədi. Bir az sonra yenidən cəhd edin.');
        return;
      }

      setNotice(
        'Əgər bu e-poçt admin hesabına aiddirsə, şifrə sıfırlama linki göndərildi.',
      );
    } catch (resetError) {
      console.error('Admin password reset request failed:', resetError);
      setError('Bərpa linki göndərilə bilmədi. Bir az sonra yenidən cəhd edin.');
    } finally {
      setLoading(false);
    }
  }

  function changeView(nextView) {
    setView(nextView);
    setError('');
    setNotice('');
  }

  return (
    <div className="mx-auto max-w-sm px-6 py-16">
      <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
        <h1 className="mb-1 font-serif text-2xl font-semibold">
          {view === 'login' ? 'Admin girişi' : 'Şifrəni bərpa et'}
        </h1>
        <p className="mb-6 text-sm text-gray-500">
          {view === 'login'
            ? 'Admin hesabınızla daxil olun.'
            : 'E-poçt ünvanınıza bərpa linki göndəriləcək.'}
        </p>

        <form
          onSubmit={view === 'login' ? handleLogin : handlePasswordReset}
          className="flex flex-col gap-3"
        >
          <label htmlFor="admin-email" className="sr-only">
            E-poçt
          </label>
          <input
            id="admin-email"
            type="email"
            required
            autoComplete="email"
            placeholder="E-poçt"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-sm border border-line px-3 py-2 text-sm"
          />

          {view === 'login' && (
            <>
              <label htmlFor="admin-password" className="sr-only">
                Şifrə
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Şifrə"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded-sm border border-line px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => changeView('reset')}
                className="self-end text-xs text-ink underline underline-offset-2"
              >
                Şifrəni unutdum
              </button>
            </>
          )}

          {error && <p className="text-xs text-crimson">{error}</p>}
          {notice && (
            <p role="status" className="text-xs text-green-700">
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-sm bg-ink py-2 text-sm font-semibold text-white hover:bg-ink2 disabled:opacity-50"
          >
            {loading
              ? 'Yoxlanılır...'
              : view === 'login'
                ? 'Daxil ol'
                : 'Bərpa linki göndər'}
          </button>
        </form>

        {view === 'reset' && (
          <button
            type="button"
            onClick={() => changeView('login')}
            className="mt-4 text-sm text-gray-600 underline underline-offset-2"
          >
            Girişə qayıt
          </button>
        )}
      </div>
    </div>
  );
}

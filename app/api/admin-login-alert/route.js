import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';

async function releaseNotification(supabase, email) {
  const { error } = await supabase.rpc('release_admin_login_alert', {
    p_email: email,
  });
  if (error) {
    console.error('Could not release admin login alert:', error);
  }
}

export async function POST(request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendApiKey = process.env.RESEND_API_KEY;
  const from = process.env.ADMIN_LOGIN_ALERT_FROM;
  const recipient = process.env.ADMIN_LOGIN_ALERT_EMAIL;

  if (!supabaseUrl || !serviceRoleKey || !resendApiKey || !from || !recipient) {
    console.error('Admin login email alerts are not fully configured.');
    return NextResponse.json({ error: 'Alert unavailable.' }, { status: 503 });
  }

  const origin = request.headers.get('origin');
  const fetchSite = request.headers.get('sec-fetch-site');
  if (
    origin !== new URL(request.url).origin ||
    (fetchSite && fetchSite !== 'same-origin')
  ) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const email =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: shouldNotify, error: recordError } = await supabase.rpc(
    'record_admin_login_failure',
    { p_email: email },
  );

  if (recordError) {
    console.error('Could not record admin login failure:', recordError);
    return NextResponse.json({ error: 'Alert unavailable.' }, { status: 503 });
  }
  if (!shouldNotify) {
    return new NextResponse(null, { status: 204 });
  }

  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject: 'PANORAMA admin giriş cəhdi',
        text: [
          'İcazəli admin hesabına 15 dəqiqə ərzində ən azı 3 uğursuz giriş cəhdi qeydə alındı.',
          `Admin e-poçtu: ${email}`,
          `Vaxt (UTC): ${new Date().toISOString()}`,
          'Şifrələr saxlanılmır və bildirişə daxil edilmir.',
        ].join('\n'),
      }),
      cache: 'no-store',
    });
  } catch (sendError) {
    console.error('Admin login alert delivery failed:', sendError);
    await releaseNotification(supabase, email);
    return NextResponse.json({ error: 'Alert delivery failed.' }, { status: 502 });
  }

  if (!response.ok) {
    console.error(
      'Admin login alert delivery failed:',
      response.status,
      await response.text(),
    );
    await releaseNotification(supabase, email);
    return NextResponse.json({ error: 'Alert delivery failed.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

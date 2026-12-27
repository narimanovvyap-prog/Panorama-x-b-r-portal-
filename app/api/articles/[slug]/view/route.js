import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';

const recentRequests = new Map();

export async function POST(request, { params }) {
  const { slug } = await params;
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 160) {
    return NextResponse.json({ error: 'Invalid article slug.' }, { status: 400 });
  }

  if (request.cookies.get(`panorama_viewed_${slug}`)?.value === '1') {
    return new NextResponse(null, { status: 204 });
  }
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';
  const key = `${ip}:${slug}`;
  const now = Date.now();
  const previous = recentRequests.get(key);

  if (previous && now - previous < 60_000) {
    return new NextResponse(null, { status: 204 });
  }

  recentRequests.set(key, now);
  if (recentRequests.size > 5000) {
    for (const [requestKey, timestamp] of recentRequests) {
      if (now - timestamp > 10 * 60_000) recentRequests.delete(requestKey);
    }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({ error: 'View tracking unavailable.' }, { status: 503 });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: article } = await supabase
    .from('articles')
    .select('id')
    .eq('slug', slug)
    .maybeSingle();

  if (!article) {
    return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
  }

  const { error } = await supabase.rpc('increment_views', {
    article_id: article.id,
  });

  if (error) {
    console.error('Could not increment article views:', error);
    return NextResponse.json({ error: 'View tracking failed.' }, { status: 500 });
  }

  const response = new NextResponse(null, { status: 204 });
  response.cookies.set(`panorama_viewed_${slug}`, '1', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60,
    path: '/',
  });
  return response;
}

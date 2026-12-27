'use client';

import { useEffect } from 'react';

export default function ViewTracker({ slug }) {
  useEffect(() => {
    if (!slug) return;

    const key = `panorama-view-${slug}`;
    if (sessionStorage.getItem(key)) return;

    sessionStorage.setItem(key, '1');

    fetch(`/api/articles/${encodeURIComponent(slug)}/view`, {
      method: 'POST',
      cache: 'no-store',
    }).catch(() => {});
  }, [slug]);

  return null;
}

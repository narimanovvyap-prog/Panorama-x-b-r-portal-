export function normalizeSearchQuery(query) {
  return String(query || '')
    .normalize('NFKC')
    .trim()
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .slice(0, 100);
}


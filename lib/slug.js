export function createSlug(text) {
  const map = {
    ə: 'e',
    ı: 'i',
    ö: 'o',
    ü: 'u',
    ş: 's',
    ç: 'c',
    ğ: 'g',
  };

  return String(text || '')
    .normalize('NFKC')
    .toLowerCase()
    .split('')
    .map((character) => map[character] || character)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160)
    .replace(/-+$/g, '');
}


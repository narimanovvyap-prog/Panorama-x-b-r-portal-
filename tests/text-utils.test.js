import test from 'node:test';
import assert from 'node:assert/strict';
import { createSlug } from '../lib/slug.js';
import { normalizeSearchQuery, escapePostgrestPattern } from '../lib/search.js';
import { sanitizeArticleHtml } from '../lib/sanitizeArticleHtml.js';

test('createSlug creates an ASCII lowercase slug', () => {
  assert.equal(createSlug('Azərbaycanın yeni xəbəri'), 'azerbaycanin-yeni-xeberi');
});

test('createSlug removes unsafe characters and limits length', () => {
  const slug = createSlug(`${'a'.repeat(200)} / test`);
  assert.ok(slug.length <= 160);
  assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('normalizeSearchQuery trims and limits input', () => {
  assert.equal(normalizeSearchQuery('  Bakı   xəbərləri  '), 'Bakı xəbərləri');
  assert.equal(normalizeSearchQuery(`a`.repeat(150)).length, 100);
});

test('escapePostgrestPattern escapes wildcard characters', () => {
  assert.equal(escapePostgrestPattern('Aydan_Əliyeva*'), 'Aydan\\_Əliyeva\\*');
});

test('sanitizeArticleHtml removes scripts and event handlers', () => {
  const dirty =
    '<p onclick="alert(1)">Xəbər</p><script>alert(1)</script><a href="javascript:alert(1)">Link</a>';
  const clean = sanitizeArticleHtml(dirty);
  assert.doesNotMatch(clean, /script|onclick|javascript/i);
  assert.match(clean, /Xəbər/);
});

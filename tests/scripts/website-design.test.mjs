#!/usr/bin/env node
/**
 * Checks that the pages keep the kieks.me website design:
 * shared design tokens, theme-aware colors and hard edges.
 */

import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const app = new URL('../../app/', import.meta.url);
const read = (path) => readFileSync(new URL(path, app), 'utf8');

const pages = ['', 'fundamentals/', 'implementations/'].flatMap((dir) =>
  readdirSync(new URL(dir, app))
    .filter((file) => file.endsWith('.html') && !file.startsWith('google'))
    .map((file) => dir + file)
);

/** Class attributes of rendered markup. Copyable code examples are escaped, so they do not match. */
const classLists = (html) =>
  [...html.replace(/<pre[^>]*>[\s\S]*?<\/pre>/g, '').matchAll(/<[a-z][^>]*?\sclass="([^"]*)"/g)].map(([, list]) =>
    list.split(/\s+/)
  );

test('styles use the shared design tokens', () => {
  assert.match(read('styles.css'), /@import "@kieksme\/kieksme-tokens\/css"/);
});

test('pages use theme-aware colors, so they stay readable in dark mode', () => {
  for (const page of [...pages, 'components/navigation.html', 'components/footer.html']) {
    for (const list of classLists(read(page))) {
      const onFixedBackground = list.some((name) => /^bg-(aqua|fuchsia|white)$/.test(name));
      const fixed = list.filter((name) => /^(bg-gray-\d+|text-gray-[4-9]00|text-aqua-700)$/.test(name));
      if (!onFixedBackground) fixed.push(...list.filter((name) => name === 'text-navy'));
      assert.deepEqual(fixed, [], `${page}: "${list.join(' ')}"`);
    }
  }
});

test('page and section titles use the pop heading', () => {
  for (const page of pages) {
    for (const [, attributes] of read(page).matchAll(/<h[12]\b([^>]*)>/g)) {
      assert.match(attributes, /\bpop-heading\b/, page);
    }
  }
});

test('navigation applies the theme and offers toggle and mobile menu', () => {
  const navigation = read('components/navigation.html');
  assert.match(navigation, /prefers-color-scheme: dark/);
  assert.match(navigation, /id="theme-toggle"[^>]*aria-label=/);
  assert.match(navigation, /<details[^>]*nav-mobile/);
  assert.match(read('main.js'), /theme-toggle/);
});

test('pages with icon tiles load the icon font', () => {
  for (const page of pages) {
    const html = read(page);
    if (!/pop-icon|include: \w+-grid/.test(html)) continue;
    assert.match(html, /<link rel="stylesheet" href="[^"]*tabler-icons\.min\.css"/, page);
  }
});

test('impressum shows a real VAT ID instead of the placeholder', () => {
  const html = readFileSync(new URL('../../app/impressum.html', import.meta.url), 'utf8');
  const id = html.match(/<strong>DE(\d{9})<\/strong>/)?.[1];
  assert.ok(id, 'VAT ID is missing');

  // German VAT IDs end in an ISO 7064 MOD 11,10 check digit; DE123456789 fails it.
  let product = 10;
  for (const digit of id.slice(0, 8)) {
    product = (2 * ((Number(digit) + product) % 10 || 10)) % 11;
  }
  assert.equal(Number(id[8]), (11 - product) % 10, 'VAT ID has a wrong check digit');
});

#!/usr/bin/env node
/**
 * Checks that every page links a social preview image that networks can show.
 */

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const app = new URL('../../app/', import.meta.url);
const assets = new URL('../../assets/', import.meta.url);
const SITE = 'https://brand.kieks.me/';

const pages = ['', 'fundamentals/', 'implementations/'].flatMap((dir) =>
  readdirSync(new URL(dir, app))
    .filter((file) => file.endsWith('.html') && !file.startsWith('google'))
    .map((file) => dir + file)
);

/** Read the content of a meta tag, also when it spans several lines. */
const meta = (html, name) =>
  html.match(new RegExp(`<meta\\s+(?:property|name)="${name}"\\s+content="([^"]*)"`))?.[1];

test('every page links an existing PNG with the declared size', () => {
  assert.ok(pages.length >= 14, `only ${pages.length} pages found`);
  for (const page of pages) {
    const html = readFileSync(new URL(page, app), 'utf8');
    const image = meta(html, 'og:image');
    assert.ok(image?.startsWith(`${SITE}og-banners/`) && image.endsWith('.png'), `${page}: ${image}`);
    assert.equal(meta(html, 'twitter:image'), image, page);
    assert.equal(meta(html, 'og:image:type'), 'image/png', page);

    // Everything in assets/ is served from the root of the site
    const png = readFileSync(new URL(image.slice(SITE.length), assets));
    assert.equal(png.toString('latin1', 1, 4), 'PNG', page);
    assert.equal(png.readUInt32BE(16), Number(meta(html, 'og:image:width')), page);
    assert.equal(png.readUInt32BE(20), Number(meta(html, 'og:image:height')), page);
  }
});

test('every banner SVG has a PNG', () => {
  const dir = new URL('og-banners/', assets);
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.svg'))) {
    assert.ok(existsSync(new URL(file.replace('.svg', '.png'), dir)), `${file}: run pnpm generate:og-banners`);
  }
});

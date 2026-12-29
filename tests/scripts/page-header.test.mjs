#!/usr/bin/env node
/**
 * Checks that every page uses the standard website header background
 * and that the former decorative circles do not come back.
 */

import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANNER_FILES,
  HALFTONE_FILE,
  renderBackgrounds,
  renderHalftone,
  updateBanner,
} from '../../scripts/generate-halftone.mjs';

const app = new URL('../../app/', import.meta.url);
const read = (path) => readFileSync(new URL(path, app), 'utf8');

const pages = ['', 'fundamentals/', 'implementations/'].flatMap((dir) =>
  readdirSync(new URL(dir, app))
    .filter((file) => file.endsWith('.html') && !file.startsWith('google'))
    .map((file) => dir + file)
);

test('every page has the standard header without decorative circles', () => {
  assert.ok(pages.length >= 15, `only ${pages.length} pages found`);
  for (const page of pages) {
    const [header, attributes] = read(page).match(/<header([^>]*)>[\s\S]*?<\/header>/) ?? [];
    assert.ok(header, `${page}: no header`);
    assert.match(attributes, /\bhero-section\b/, page);
    assert.doesNotMatch(attributes, /\bbg-/, `${page}: background must come from .hero-section`);
    assert.doesNotMatch(header, /hero-decorative-circle/, page);
    // These colors are unreadable on the aqua background
    assert.doesNotMatch(header, /\btext-(aqua|fuchsia|white|navy-300|gray-300)\b/, page);
  }
});

test('the header teeth match the background of the following section', () => {
  for (const page of pages) {
    const html = read(page);
    const section = html.slice(html.indexOf('</header>')).match(/<section[^>]*class="([^"]*)"/)?.[1] ?? '';
    const isPage = /<header[^>]*\bhero-section-on-page\b/.test(html);
    assert.equal(isPage, section.includes('section-page'), page);
  }
});

test('styles contain no decorative circles', () => {
  assert.doesNotMatch(read('styles.css'), /hero-decorative-circle/);
});

test('halftone.svg is up to date with its generator', () => {
  assert.equal(readFileSync(HALFTONE_FILE, 'utf8'), renderHalftone());
});

test('background images are up to date with their generator', () => {
  const backgrounds = renderBackgrounds();
  const dir = new URL('../../assets/backgrounds/', import.meta.url);
  assert.deepEqual(
    readdirSync(dir).sort(),
    backgrounds.map(([file]) => file.pathname.split('/').pop()).sort()
  );
  for (const [file, svg] of backgrounds) assert.equal(readFileSync(file, 'utf8'), svg, file.pathname);
});

test('banners use the halftone pattern instead of decorative circles', () => {
  const samples = new URL('../../examples/github/', import.meta.url);
  const sampleFiles = readdirSync(samples)
    .filter((file) => file.endsWith('.svg'))
    .map((file) => new URL(file, samples));

  for (const file of [...BANNER_FILES, ...sampleFiles]) {
    const svg = readFileSync(file, 'utf8');
    assert.match(svg, /<g id="halftone"/, file.pathname);
    assert.equal(svg, updateBanner(svg), `${file.pathname}: run pnpm generate:halftone`);
    assert.doesNotMatch(svg.replace(/<g id="halftone".*<\/g>/, ''), /<(circle|ellipse)/, file.pathname);
  }
});

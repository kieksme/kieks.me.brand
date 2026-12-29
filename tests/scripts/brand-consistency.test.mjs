#!/usr/bin/env node
/**
 * Checks that the brand palette is the same everywhere it is written down,
 * and that the published design tokens do not drift away from it.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import assert from 'node:assert/strict';

const root = new URL('../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const require = createRequire(import.meta.url);

const colors = JSON.parse(read('assets/colors/colors.json'));
const tokens = require('@kieksme/kieksme-tokens/tokens.json');

// Token colors that are knowingly not part of the official palette.
// Remove an entry once the color is official.
const UNOFFICIAL_TOKENS = new Set(['pop-purple-deep']);

/** Collects every `{ hex, rgb }` entry with its path, e.g. `selection.aqua`. */
function collect(node, path = []) {
  if (!node || typeof node !== 'object') return [];
  const own = typeof node.hex === 'string' ? [{ path: path.join('.'), ...node }] : [];
  return [...own, ...Object.entries(node).flatMap(([key, child]) => collect(child, [...path, key]))];
}

/** Reads `--color-*` hex variables from a stylesheet. */
function cssColors(path) {
  const matches = read(path).matchAll(/--(color-[\w-]+):\s*(#[\da-f]{6})\s*;/gi);
  return new Map([...matches].map(([, name, hex]) => [name, hex.toUpperCase()]));
}

const palette = collect(colors);
const css = cssColors('assets/colors/colors.css');
const official = new Set([...palette.map(({ hex }) => hex.toUpperCase()), ...css.values()]);

test('colors.json: RGB values match the hex values', () => {
  for (const { path, hex, rgb } of palette) {
    const expected = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    assert.deepEqual([rgb.r, rgb.g, rgb.b], expected, path);
  }
});

test('colors.css contains every selection color, shade and the link color', () => {
  const values = new Set(css.values());
  for (const { path, hex } of [...collect(colors.selection), ...collect(colors.link)]) {
    assert.ok(values.has(hex.toUpperCase()), `${path || 'link'} ${hex} is missing in colors.css`);
  }
});

test('app/styles.css uses the same values as colors.css', () => {
  const app = cssColors('app/styles.css');
  for (const [name, hex] of css) assert.equal(app.get(name), hex, name);
});

test('guidelines document every color of colors.json', () => {
  const guide = read('guidelines/COLOR_PALETTE.md').toUpperCase();
  for (const { path, hex } of palette) assert.ok(guide.includes(hex.toUpperCase()), `${path} ${hex}`);
});

test('swatches only use official colors', () => {
  for (const file of readdirSync(new URL('assets/colors/swatches/', root))) {
    const [hex] = read(`assets/colors/swatches/${file}`).match(/#[\da-f]{6}/i) ?? [];
    assert.ok(hex && official.has(hex.toUpperCase()), `${file}: ${hex}`);
  }
});

test('design tokens: named palette colors match colors.css', () => {
  for (const [name, hex] of css) {
    // Tokens name these three differently, they are covered by the next test.
    if (['color-purple', 'color-red', 'color-link'].includes(name)) continue;
    assert.equal(tokens.light[name]?.toUpperCase(), hex, name);
  }
});

test('design tokens: brand colors and link color are official', () => {
  assert.equal(tokens.light['text-link'].toUpperCase(), css.get('color-link'));
  assert.equal(tokens.brand['pop-purple'].toUpperCase(), css.get('color-purple'));
  assert.equal(tokens.brand['pop-red'].toUpperCase(), css.get('color-red'));
  for (const [name, value] of Object.entries(tokens.brand)) {
    if (!/^#[\da-f]{6}$/i.test(value) || UNOFFICIAL_TOKENS.has(name)) continue;
    assert.ok(official.has(value.toUpperCase()), `${name} ${value} is not in the palette`);
  }
});

test('design tokens: font families match the typography guidelines', () => {
  const guide = read('guidelines/TYPOGRAPHY.md');
  for (const name of ['font-heading', 'font-body']) {
    const [, family] = tokens.typography[name].match(/"([^"]+)"/);
    assert.ok(guide.includes(`Font Family: ${family}`), `${name}: ${family}`);
  }
});

#!/usr/bin/env node
/**
 * Generates the halftone dot pattern of the kieks.me website for this repository:
 *
 * - app/halftone.svg: CSS mask behind the page headers. Its fill color does not
 *   matter; the visible color is `--hero-dots`.
 * - assets/backgrounds/: background images to download, in light and dark
 * - assets/og-banners/ and assets/readme-header.svg: only the pattern is
 *   replaced, everything else in these files is edited by hand
 *
 * Same geometry as the `Halftone` component of the website: dots grow towards
 * the top right corner.
 */

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const HALFTONE_FILE = new URL('../app/halftone.svg', import.meta.url);
const ASSETS = new URL('../assets/', import.meta.url);

/** Header colors of the website (`--hero-bg` and `--hero-dots`) */
export const THEMES = {
  light: { background: '#00FFDC', dots: '#1E2A45' },
  dark: { background: '#1E2A45', dots: '#00FFDC' },
};

export const BACKGROUND_SIZES = {
  square: [500, 500],
  webapp: [700, 700],
  banner: [1200, 600],
  '16-9': [1920, 1080],
};

const round = (value) => Math.round(value * 100) / 100;

function renderDots({ width = 620, height = 560, pitch = 20, d0 = 14.78, k = 0.018 } = {}) {
  const dots = [];
  for (let y = pitch / 2; y < height; y += pitch) {
    for (let x = pitch / 2; x < width; x += pitch) {
      // Diameter shrinks linearly with the distance to the top right corner
      const diameter = Math.max(1.2, d0 - k * Math.hypot(x - width, y));
      dots.push(`<circle cx="${x}" cy="${y}" r="${round(diameter / 2)}"/>`);
    }
  }
  return dots.join('');
}

/** Builds the markup of app/halftone.svg. Defaults match the website header. */
export function renderHalftone({ width = 620, height = 560 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${renderDots({ width, height })}</svg>\n`;
}

/** Builds the pattern for the top right corner of an image, scaled to its size. */
export function renderHalftoneGroup(width, height, color) {
  // On the website, the pattern sits in a header of about 1440 x 800 px
  const scale = round(Math.max(width / 1440, height / 800));
  const dots = renderDots({ height: Math.min(560, height / scale) });
  return `<g id="halftone" fill="${color}" opacity="0.22" transform="translate(${round(width - 620 * scale)} 0) scale(${scale})">${dots}</g>`;
}

/** Builds a background image. */
export function renderBackground(width, height, { background, dots }) {
  return [
    `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">`,
    `<rect width="${width}" height="${height}" fill="${background}"/>`,
    renderHalftoneGroup(width, height, dots),
    '</svg>\n',
  ].join('\n');
}

/** Replaces the pattern in a navy banner. */
export function updateBanner(svg) {
  const [, width, height] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
  return svg.replace(/<g id="halftone".*<\/g>/, renderHalftoneGroup(width, height, THEMES.dark.dots));
}

/** All banners that contain the pattern. */
export const BANNER_FILES = [
  new URL('readme-header.svg', ASSETS),
  ...readdirSync(new URL('og-banners/', ASSETS))
    .filter((file) => file.endsWith('.svg'))
    .map((file) => new URL(`og-banners/${file}`, ASSETS)),
];

/** Returns [file URL, content] for every background image. */
export function renderBackgrounds() {
  return Object.entries(BACKGROUND_SIZES).flatMap(([size, [width, height]]) =>
    Object.entries(THEMES).map(([theme, colors]) => [
      new URL(`backgrounds/kieks.me-background-${size}-${theme}.svg`, ASSETS),
      renderBackground(width, height, colors),
    ])
  );
}

// Write the files only when called directly, not when imported by the tests
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(new URL('backgrounds/', ASSETS), { recursive: true });
  const files = [
    [HALFTONE_FILE, renderHalftone()],
    ...renderBackgrounds(),
    ...BANNER_FILES.map((file) => [file, updateBanner(readFileSync(file, 'utf8'))]),
  ];
  for (const [file, content] of files) {
    writeFileSync(file, content);
    console.log(`✓ Wrote ${fileURLToPath(file)}`);
  }
}

#!/usr/bin/env node
/**
 * Generates app/halftone.svg, the dot pattern behind the page headers.
 *
 * Same geometry as the `Halftone` component of the kieks.me website: dots grow
 * towards the top right corner. The SVG is used as a CSS mask, so its fill
 * color does not matter; the visible color is `--hero-dots`.
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const HALFTONE_FILE = new URL('../app/halftone.svg', import.meta.url);

/** Builds the SVG markup. Defaults match the website header. */
export function renderHalftone({ width = 620, height = 560, pitch = 20, d0 = 14.78, k = 0.018 } = {}) {
  const dots = [];
  for (let y = pitch / 2; y < height; y += pitch) {
    for (let x = pitch / 2; x < width; x += pitch) {
      // Diameter shrinks linearly with the distance to the top right corner
      const diameter = Math.max(1.2, d0 - k * Math.hypot(x - width, y));
      dots.push(`<circle cx="${x}" cy="${y}" r="${Math.round((diameter / 2) * 100) / 100}"/>`);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${dots.join('')}</svg>\n`;
}

// Write the file only when called directly, not when imported by the tests
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(HALFTONE_FILE, renderHalftone());
  console.log(`✓ Wrote ${fileURLToPath(HALFTONE_FILE)}`);
}

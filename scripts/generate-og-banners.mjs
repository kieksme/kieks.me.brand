#!/usr/bin/env node
/**
 * Renders the social preview images in assets/og-banners/ from SVG to PNG.
 *
 * Most social networks do not show SVG images, so the pages link the PNGs.
 * They are served at https://brand.kieks.me/og-banners/.
 */

import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const banners = fileURLToPath(new URL('../assets/og-banners/', import.meta.url));
const fonts = fileURLToPath(new URL('../assets/fonts/', import.meta.url));

// Use the brand fonts from this repository, whether they are installed or not.
// The variable has to be set before sharp loads fontconfig.
const temp = mkdtempSync(join(tmpdir(), 'og-banners-'));
const config = join(temp, 'fonts.conf');
writeFileSync(
  config,
  `<?xml version="1.0"?><fontconfig><dir>${fonts}</dir><cachedir>${join(temp, 'cache')}</cachedir></fontconfig>\n`
);
process.env.FONTCONFIG_FILE = config;

try {
  const { default: sharp } = await import('sharp');
  for (const file of readdirSync(banners).filter((name) => name.endsWith('.svg'))) {
    const output = join(banners, file.replace(/\.svg$/, '.png'));
    await sharp(readFileSync(join(banners, file))).png({ compressionLevel: 9 }).toFile(output);
    console.log(`✓ Wrote ${output}`);
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}

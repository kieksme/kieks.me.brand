#!/usr/bin/env node
/**
 * Checks the ZIP files that the release workflow attaches to a release.
 */

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../../', import.meta.url));

/** Read the file names from a ZIP's central directory. */
function zipEntries(file) {
  const zip = readFileSync(file);
  const end = zip.lastIndexOf(Buffer.from('PK\x05\x06', 'latin1'));
  let offset = zip.readUInt32LE(end + 16);
  return Array.from({ length: zip.readUInt16LE(end + 10) }, () => {
    const nameLength = zip.readUInt16LE(offset + 28);
    const name = zip.toString('utf8', offset + 46, offset + 46 + nameLength);
    offset += 46 + nameLength + zip.readUInt16LE(offset + 30) + zip.readUInt16LE(offset + 32);
    return name;
  });
}

test('release ZIPs contain the expected files', () => {
  const out = mkdtempSync(join(tmpdir(), 'release-zips-'));
  try {
    execFileSync(join(root, 'scripts/create-release-zips.sh'), ['1.2.3', out]);

    const expected = {
      assets: ['README.md', 'LICENSE', 'assets/favicon.svg', 'assets/colors/colors.css'],
      logos: ['logos/', 'favicon.svg'],
      colors: ['colors/colors.css', 'colors/colors.json'],
      fonts: ['fonts/'],
      icons: ['icons/'],
    };
    assert.deepEqual(
      readdirSync(out).sort(),
      Object.keys(expected).map((name) => `kieks-me-${name}-v1.2.3.zip`).sort(),
    );
    for (const [name, files] of Object.entries(expected)) {
      const entries = zipEntries(join(out, `kieks-me-${name}-v1.2.3.zip`));
      for (const file of files) assert.ok(entries.includes(file), `${file} is missing in the ${name} ZIP`);
    }
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});

test('release workflow does not call tools missing on the self-hosted runner', () => {
  const workflow = readFileSync(join(root, '.github/workflows/release.yml'), 'utf8');
  assert.doesNotMatch(workflow, /^\s*(zip|gh) /m);
});

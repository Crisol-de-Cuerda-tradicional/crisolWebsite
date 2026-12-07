import { readlinkSync, symlinkSync, unlinkSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const link = join(root, 'node_modules', '.bin', 'tsc');
const desired = relative(dirname(link), join(root, 'node_modules', 'typescript', 'bin', 'tsc'));

try {
  if (readlinkSync(link) === desired) {
    process.exit(0);
  }
} catch {
  // The link is missing or is not a symlink.
}

try {
  unlinkSync(link);
} catch {
  // Nothing to replace.
}

symlinkSync(desired, link);

/**
 * Builds the site into dist, then rebuilds the double-click copy in open-me.
 * Works with Bun or Node.js:
 *   bun scripts/build-site.mjs            one build
 *   bun scripts/build-site.mjs --watch    rebuild on every file change
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { build } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const watch = process.argv.includes('--watch');

process.chdir(root);

function makePortable() {
  execFileSync(process.execPath, [path.join(root, 'scripts', 'make-portable.mjs')], {
    cwd: root,
    stdio: 'inherit',
  });
  console.log('open-me updated from dist.');
}

if (watch) {
  const watcher = await build({ build: { watch: {} } });
  watcher.on('event', (event) => {
    if (event.code === 'ERROR') {
      console.error('Build failed:', event.error?.message ?? event.error);
    }
    if (event.code === 'END') {
      try {
        makePortable();
      } catch (err) {
        console.error('open-me was not updated:', err.message);
      }
    }
  });
} else {
  await build();
  makePortable();
}

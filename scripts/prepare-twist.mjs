import { createWriteStream } from 'node:fs';
import { mkdir, stat, rename, rm, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import { readFile } from 'node:fs/promises';

const root = fileURLToPath(new URL('../', import.meta.url));
const asset = JSON.parse(await readFile(join(root, 'src', 'twist-asset.json'), 'utf8'));
const directory = join(root, 'public', 'media-cache');
const destination = join(directory, 'Twist-' + asset.id + '.mp4');
const temp = destination + '.' + process.pid + '.part';
const existing = join(root, 'public', 'images', 'Twist-copy.mp4');
async function correctSize(path) {
  try { return (await stat(path)).size === asset.size; } catch { return false; }
}

try {
  await mkdir(directory, { recursive: true });
  if (await correctSize(destination)) {
    console.log('[Twist] Local video ready.');
  } else {
    console.log('[Twist] Preparing local video (first run only)...');
    if (await correctSize(existing)) {
      await copyFile(existing, temp);
    } else {
      const response = await fetch(asset.url + '?v=' + asset.id, {
        redirect: 'follow', signal: AbortSignal.timeout(180000),
      });
      if (!response.ok || !response.body) throw new Error('HTTP ' + response.status);
      await pipeline(Readable.fromWeb(response.body), createWriteStream(temp));
    }
    if (!(await correctSize(temp))) throw new Error('Incomplete download');
    await rm(destination, { force: true });
    await rename(temp, destination);
    console.log('[Twist] Local video ready. Playback no longer depends on the internet.');
  }
} catch (error) {
  await rm(temp, { force: true }).catch(() => {});
  console.warn('[Twist] Local video unavailable: ' + error.message + '. Streaming fallback will be used.');
}

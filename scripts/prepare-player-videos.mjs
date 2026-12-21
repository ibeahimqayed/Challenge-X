import { createWriteStream } from 'node:fs';
import { mkdir, stat, rename, rm, copyFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const root = fileURLToPath(new URL('../', import.meta.url));
const assets = JSON.parse(await readFile(join(root, 'src', 'player-video-assets.json'), 'utf8'));
const directory = join(root, 'public', 'media-cache');
await mkdir(directory, { recursive: true });

async function correctSize(path, size) {
  try { return (await stat(path)).size === size; } catch { return false; }
}

async function prepare(name, asset) {
  const destination = join(directory, asset.cacheFile);
  const temp = destination + '.' + process.pid + '.part';
  try {
    if (await correctSize(destination, asset.size)) {
      console.log('[' + name + '] Local video ready.');
      return true;
    }

    console.log('[' + name + '] Preparing local video (first run only)...');
    const candidates = [join(root, 'public', 'images', name), join(directory, name)];
    let copied = false;
    for (const candidate of candidates) {
      if (await correctSize(candidate, asset.size)) {
        await copyFile(candidate, temp);
        copied = true;
        break;
      }
    }
    if (!copied) {
      const response = await fetch(asset.url + '?v=' + asset.id, {
        redirect: 'follow', signal: AbortSignal.timeout(600000),
      });
      if (!response.ok || !response.body) throw new Error('HTTP ' + response.status);
      await pipeline(Readable.fromWeb(response.body), createWriteStream(temp));
    }
    if (!(await correctSize(temp, asset.size))) throw new Error('Incomplete download');
    await rm(destination, { force: true });
    await rename(temp, destination);
    console.log('[' + name + '] Local video ready.');
    return true;
  } catch (error) {
    await rm(temp, { force: true }).catch(() => {});
    console.warn('[' + name + '] Local video unavailable: ' + error.message + '. Run npm run dev again to retry.');
    return false;
  }
}

const results = await Promise.all(Object.entries(assets).map(([name, asset]) => prepare(name, asset)));
if (results.every(Boolean)) console.log('[Player videos] All four videos are ready for offline playback.');
else console.warn('[Player videos] Some videos could not be prepared; only downloaded videos can play.');

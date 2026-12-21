import { createWriteStream } from 'node:fs';
import { mkdir, stat, rename, rm, copyFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const root = fileURLToPath(new URL('../', import.meta.url));
const assets = JSON.parse(await readFile(join(root, 'src', 'twist-asset.json'), 'utf8'));
const directory = join(root, 'public', 'media-cache');
await mkdir(directory, { recursive: true });

async function correctSize(path, size) {
  try { return (await stat(path)).size === size; } catch { return false; }
}

async function prepare(asset) {
  const destination = join(directory, asset.cacheFile);
  const temp = destination + '.' + process.pid + '.part';
  try {
    if (await correctSize(destination, asset.size)) {
      console.log('[' + asset.name + '] Local media ready.');
      return true;
    }
    console.log('[' + asset.name + '] Preparing local media (first run only)...');
    let copied = false;
    for (const candidate of [join(root, 'public', 'images', asset.name), join(directory, asset.name)]) {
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
    console.log('[' + asset.name + '] Local media ready.');
    return true;
  } catch (error) {
    await rm(temp, { force: true }).catch(() => {});
    console.warn('[' + asset.name + '] Local media unavailable: ' + error.message + '. Run npm run dev again to retry.');
    return false;
  }
}
const results = await Promise.all(Object.values(assets).map(prepare));
if (results.every(Boolean)) console.log('[Twist] Video and music ready for synchronized offline playback.');
else console.warn('[Twist] Download both files before playing the transition.');

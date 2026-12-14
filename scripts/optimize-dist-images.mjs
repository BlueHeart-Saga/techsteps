// Creates smaller WebP copies of large images in dist/images.
//
// For every PNG/JPEG/WebP over MIN_BYTES, writes "<file>.opt.webp" next to it
// (max MAX_WIDTH px wide). The production server (scripts/azure-server.js)
// serves that copy to browsers that accept WebP, so no page or CMS image
// reference has to change. Originals are left untouched in dist/ and public/.
import fs from 'fs';
import path from 'path';

const MIN_BYTES = 100 * 1024;
const MAX_WIDTH = 1920;
const QUALITY = 80;
// Only keep the copy if it saves at least this fraction.
const MIN_SAVING = 0.15;
const EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);
export const OPTIMIZED_SUFFIX = '.opt.webp';

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.isFile()) yield full;
  }
}

export async function optimizeDistImages(distDir) {
  const imagesDir = path.join(distDir, 'images');
  if (!fs.existsSync(imagesDir)) {
    console.log('[optimize-images] No dist/images folder; skipping.');
    return;
  }

  let sharp;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    console.warn('[optimize-images] sharp is not installed; skipping image optimisation.');
    return;
  }

  const candidates = [...walk(imagesDir)].filter((file) => {
    if (file.endsWith(OPTIMIZED_SUFFIX)) return false;
    if (!EXTENSIONS.has(path.extname(file).toLowerCase())) return false;
    return fs.statSync(file).size >= MIN_BYTES;
  });

  let written = 0;
  let before = 0;
  let after = 0;

  // Small worker pool keeps memory reasonable on CI runners.
  const queue = [...candidates];
  async function worker() {
    while (queue.length > 0) {
      const file = queue.shift();
      const size = fs.statSync(file).size;
      try {
        const output = await sharp(file, { animated: false, limitInputPixels: 100_000_000 })
          .rotate()
          .resize({ width: MAX_WIDTH, withoutEnlargement: true })
          .webp({ quality: QUALITY, effort: 4 })
          .toBuffer();
        if (output.length <= size * (1 - MIN_SAVING)) {
          fs.writeFileSync(file + OPTIMIZED_SUFFIX, output);
          written += 1;
          before += size;
          after += output.length;
        }
      } catch (err) {
        console.warn(`[optimize-images] Skipped ${path.relative(distDir, file)}: ${err.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));

  const mb = (n) => (n / 1024 / 1024).toFixed(1);
  console.log(
    `[optimize-images] ${written}/${candidates.length} images optimised: ${mb(before)} MB -> ${mb(after)} MB`,
  );
}

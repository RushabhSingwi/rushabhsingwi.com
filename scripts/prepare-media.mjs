#!/usr/bin/env node
/**
 * Prepares website media from the private originals in raw-assets/.
 *
 *   npm run media
 *
 * - Reads ONLY the files listed in MANIFEST below (never the whole folder).
 * - HEIC/HEIF are decoded with macOS `sips` (sharp's prebuilt libheif has no HEVC).
 * - Every output is re-encoded by sharp WITHOUT metadata: no EXIF, no GPS,
 *   no camera serials, no C2PA. Orientation is baked into the pixels.
 * - Outputs land in src/assets/photos/ as clean master JPEGs. Astro's <Picture>
 *   then generates responsive AVIF/WebP sizes at build time.
 * - The waveboard clip is trimmed, rotated, muted and encoded to MP4 + WebM
 *   with a poster frame, into public/media/.
 *
 * To add or replace a photo: add a row to MANIFEST, run `npm run media`,
 * then reference it from src/data/photos.ts.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('..', import.meta.url).pathname;
const RAW = join(ROOT, 'raw-assets');
const OUT = join(ROOT, 'src/assets/photos');
const VIDEO_OUT = join(ROOT, 'public/media');

/** [source path relative to raw-assets, output slug, max long edge] */
const MANIFEST = [
  ['Website-1-001/20231231_093738.jpg', 'mountain', 2800],
  ['Website-1-001/DSC_0063.JPG', 'paragliding', 2400],
  ['Website-1-001/20230501_052429.jpg', 'motorcycle', 2400],
  ['Website-1-001/20241217_082104.jpg', 'sea', 2000],
  ['Website-1-001/motion_photo_5585959403112102796.jpg', 'misty-rock', 1200],
  ['Website-1-001/motion_photo_2173165617765568261.jpg', 'misty-rock-wide', 1200],
  ['Website-1-001/IMG_6224.HEIC', 'hill', 2000],
  ['Website-1-001/IMG_0860-1.jpg', 'bangkok', 1200],
  ['Website-1-001/20260325_233059.jpg', 'ferrari', 2000],
  ['Website-1-001/IMG_20240812_005315_907.jpg', 'mural', 1200],
  ['Website-1-001/1000182363.webp', 'gym-story', 1600],
  ['Website-1-001/IMG_0828.HEIC', 'sky', 2400],
  ['Website-1-001/IMG_1237.HEIC', 'sundae', 1400],
  ['Website-1-001/20260325_090850.jpg', 'wall', 1600],
  ['workspace/IMG_1296.HEIC', 'desk-room', 2400],
  ['workspace/IMG_1299.HEIC', 'desk-close', 2800],
];

const VIDEO = {
  src: 'Website-1-001/20240328_232223.mp4',
  slug: 'waveboard',
  start: 11.2,
  duration: 4.6,
};

mkdirSync(OUT, { recursive: true });
mkdirSync(VIDEO_OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'rs-media-'));

function decodeToTemp(src) {
  const ext = extname(src).toLowerCase();
  if (ext === '.heic' || ext === '.heif') {
    const out = join(tmp, `${Date.now()}-${Math.random().toString(36).slice(2)}.png`);
    execFileSync('sips', ['-s', 'format', 'png', src, '--out', out], { stdio: 'ignore' });
    return out;
  }
  return src;
}

try {
  for (const [rel, slug, max] of MANIFEST) {
    const src = join(RAW, rel);
    if (!existsSync(src)) {
      console.warn(`skip (missing): ${rel}`);
      continue;
    }
    const decoded = decodeToTemp(src);
    const out = join(OUT, `${slug}.jpg`);
    // .rotate() applies EXIF orientation; sharp drops all metadata by default.
    const info = await sharp(decoded)
      .rotate()
      .resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(out);
    console.log(`${slug.padEnd(16)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}kB  <- ${rel}`);
  }

  // Waveboard loop: the original is portrait footage stored sideways.
  const vsrc = join(RAW, VIDEO.src);
  if (existsSync(vsrc)) {
    const base = join(VIDEO_OUT, VIDEO.slug);
    const common = ['-y', '-v', 'error', '-ss', String(VIDEO.start), '-t', String(VIDEO.duration), '-i', vsrc, '-an', '-map_metadata', '-1'];
    const vf = 'transpose=1,scale=540:-2,fps=30';
    execFileSync('ffmpeg', [...common, '-vf', vf, '-c:v', 'libx264', '-profile:v', 'main', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${base}.mp4`]);
    execFileSync('ffmpeg', [...common, '-vf', vf, '-c:v', 'libvpx-vp9', '-crf', '38', '-b:v', '0', '-row-mt', '1', `${base}.webm`]);
    const posterTmp = join(tmp, 'poster.png');
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(VIDEO.start + 1.4), '-i', vsrc, '-frames:v', '1', '-vf', vf, posterTmp]);
    await sharp(posterTmp).webp({ quality: 70 }).toFile(`${base}-poster.webp`);
    console.log(`video            -> public/media/${VIDEO.slug}.{mp4,webm} + poster`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

#!/usr/bin/env node
/**
 * Prepares website media from the private originals in raw pics/ (private, git-ignored).
 *
 *   npm run media
 *   npm run media -- generated-portrait night-desk night-waveboard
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
const RAW = join(ROOT, 'raw pics');
const OUT = join(ROOT, 'src/assets/photos');
const VIDEO_OUT = join(ROOT, 'public/media');
const selected = new Set(process.argv.slice(2));

/** [source file in raw pics/, output slug, max long edge, optional crop as fractions of the upright frame] */
const MANIFEST = [
  ['20231231_093738.jpg', 'mountain', 2800],
  ['DSC_0063.JPG', 'paragliding', 2400],
  ['20230501_052429.jpg', 'motorcycle', 2400],
  ['20241217_082104.jpg', 'sea', 2000],
  ['motion_photo_5585959403112102796.jpg', 'misty-rock', 1200],
  ['motion_photo_2173165617765568261.jpg', 'misty-rock-wide', 1200],
  ['IMG_6224.HEIC', 'hill', 2000],
  ['IMG_0860-1.jpg', 'bangkok', 1200],
  ['CD50AC9E-B621-4191-B44B-04D86BE0D7C4.png', 'generated-portrait', 1000],
  ['IMG_0717.HEIC', 'night-desk', 1280],
  ['IMG_20240812_005315_907.jpg', 'mural', 1200],
  ['1000182363.webp', 'gym-story', 1600],
  ['IMG_0828.HEIC', 'sky', 2400],
  // Keep the poem and its signature, outside the Instagram interface.
  ['IMG_1535.jpg', 'instagram-sher', 1040, { left: 0.043, top: 0.14, width: 0.923, height: 0.812 }],
  ['IMG_1237.HEIC', 'sundae', 1400],
  ['20260325_090850.jpg', 'wall', 1600],
  ['IMG_1296.HEIC', 'desk-room', 2400],
  ['IMG_1299.HEIC', 'desk-close', 2800],
  // Dec 2026 additions
  ['IMG_1035.HEIC', 'desk-me', 2000],
  ['IMG_1531.HEIC', 'stickers', 1800],
  ['IMG_1532.HEIC', 'pegboard', 1800],
  ['IMG_1533.HEIC', 'macmini', 1400],
  ['IMG_1534.HEIC', 'pc', 1400],
  // Ravix on his laptop in a café; cropped above the tables so no other customers are in frame.
  ['IMG_1428.HEIC', 'ravix-cafe', 2000, { left: 0, top: 0.17, width: 1, height: 0.83 }],
  // Valorant result: only his own MVP card (other players' names are cropped out).
  ['IMG_0600.HEIC', 'valorant-mvp', 1400, { left: 0.43, top: 0.17, width: 0.185, height: 0.53 }],
];

/**
 * Silent loops. `crop` is ffmpeg crop on the upright frame (iw/ih expressions); `w` is the output width.
 * `webm: false` ships MP4 only (when VP9 comes out larger, e.g. sea spray).
 * ffmpeg auto-applies the phone's rotation flag; `vf` overrides for sources stored sideways without one.
 */
const VIDEOS = [
  // Waveboard + basketball + phone, indoors. 12.0–15.2 s is the stretch with nothing personal on the walls.
  { src: '3e8d6292-a911-4301-941d-7d67eb79fb36.mov', slug: 'balance', start: 12.0, duration: 3.2, crop: 'iw:iw*5/4:0:(ih-iw*5/4)*0.55', w: 480, crf: 29, posterAt: 1.5 },
  { src: '20240328_232223.mp4', slug: 'night-waveboard', start: 11.2, duration: 4.6, vf: 'transpose=1', w: 540, crf: 29, posterAt: 1.4 },
  // Pull-ups. A narrow strip around him only: the people watching are outside the crop.
  { src: 'IMG_2658.MOV', slug: 'pullups', start: 6.0, duration: 3.6, crop: 'iw*0.46:ih*0.84:iw*0.27:ih*0.04', w: 400, crf: 31, posterAt: 1.2 },
  // Beach push-ups, 15 Dec 2024.
  { src: 'IMG_1044.MOV', slug: 'pushups', start: 2.0, duration: 3.2, crop: 'iw*0.62:iw*0.62*9/16:0:ih*0.12', w: 720, crf: 31, webm: false, posterAt: 1.0 },
];

mkdirSync(OUT, { recursive: true });
mkdirSync(VIDEO_OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'rs-media-'));

function decodeToTemp(src, slug) {
  const ext = extname(src).toLowerCase();
  if (ext === '.heic' || ext === '.heif') {
    const out = join(tmp, `${Date.now()}-${Math.random().toString(36).slice(2)}.png`);
    // This HEIC uses a tiled image that sips doesn't decode reliably.
    if (slug === 'night-desk') execFileSync('ffmpeg', ['-v', 'error', '-i', src, '-frames:v', '1', out]);
    else execFileSync('sips', ['-s', 'format', 'png', src, '--out', out], { stdio: 'ignore' });
    return out;
  }
  return src;
}

try {
  for (const [rel, slug, max, crop] of MANIFEST) {
    if (selected.size && !selected.has(slug)) continue;
    const src = join(RAW, rel);
    if (!existsSync(src)) {
      console.warn(`skip (missing): ${rel}`);
      continue;
    }
    const decoded = decodeToTemp(src, slug);
    const out = join(OUT, `${slug}.jpg`);
    // .rotate() applies EXIF orientation; sharp drops all metadata by default.
    let img = sharp(decoded).rotate();
    if (crop) {
      // Bake the rotation first so the crop fractions refer to the upright frame.
      const upright = await img.toBuffer({ resolveWithObject: true });
      const { width: W, height: H } = upright.info;
      img = sharp(upright.data).extract({ left: Math.round(crop.left * W), top: Math.round(crop.top * H), width: Math.round(crop.width * W), height: Math.round(crop.height * H) });
    }
    if (slug === 'night-desk') {
      // Blur both displays before writing any public image. The polygon hugs their bezels.
      const upright = await img.resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true }).toBuffer();
      const { width, height } = await sharp(upright).metadata();
      const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 680 907" preserveAspectRatio="none"><path fill="white" d="M83 399 291 384 318 611 105 646Z M290 410 596 362 626 551 313 586Z"/></svg>`);
      const blurred = await sharp(upright).blur(24).ensureAlpha().toBuffer();
      const screens = await sharp(blurred).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
      img = sharp(upright).composite([{ input: screens }]);
    }
    const info = await img
      .resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(out);
    console.log(`${slug.padEnd(16)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}kB  <- ${rel}`);
  }

  for (const v of VIDEOS) {
    if (selected.size && !selected.has(v.slug)) continue;
    const vsrc = join(RAW, v.src);
    if (!existsSync(vsrc)) { console.warn(`skip (missing): ${v.src}`); continue; }
    const base = join(VIDEO_OUT, v.slug);
    const vf = [v.vf, v.crop && `crop=${v.crop}`, `scale=${v.w}:-2`, 'fps=30'].filter(Boolean).join(',');
    const common = ['-y', '-v', 'error', '-ss', String(v.start), '-t', String(v.duration), '-i', vsrc, '-an', '-map_metadata', '-1', '-vf', vf];
    execFileSync('ffmpeg', [...common, '-c:v', 'libx264', '-profile:v', 'main', '-crf', String(v.crf ?? 27), '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${base}.mp4`]);
    if (v.webm !== false) execFileSync('ffmpeg', [...common, '-c:v', 'libvpx-vp9', '-crf', String((v.crf ?? 27) + 13), '-b:v', '0', '-row-mt', '1', `${base}.webm`]);
    const posterTmp = join(tmp, `${v.slug}.png`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(v.start + v.posterAt), '-i', vsrc, '-frames:v', '1', '-vf', vf, posterTmp]);
    await sharp(posterTmp).webp({ quality: 70 }).toFile(`${base}-poster.webp`);
    console.log(`video ${v.slug.padEnd(10)} -> public/media/${v.slug}.{mp4,webm} + poster`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

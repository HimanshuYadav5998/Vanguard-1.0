import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC_ART = path.join(ROOT, 'assets-source', 'art');
const SRC_BRAND = path.join(ROOT, 'assets-source', 'brand');
const OUT_ASSETS = path.join(ROOT, 'src', 'assets', 'optimized');
const OUT_SRC_ASSETS = path.join(ROOT, 'src', 'assets');
const OUT_PUBLIC = path.join(ROOT, 'public');

await fs.mkdir(OUT_ASSETS, { recursive: true });
await fs.mkdir(OUT_SRC_ASSETS, { recursive: true });
await fs.mkdir(OUT_PUBLIC, { recursive: true });

// 1. Copy rebuilt brand SVGs to src/assets and public/favicon.svg
await fs.copyFile(
  path.join(SRC_BRAND, 'vanguard-shield.svg'),
  path.join(OUT_SRC_ASSETS, 'vanguard-shield.svg')
);
await fs.copyFile(
  path.join(SRC_BRAND, 'vanguard-logo.svg'),
  path.join(OUT_SRC_ASSETS, 'vanguard-logo.svg')
);
await fs.copyFile(
  path.join(SRC_BRAND, 'vanguard-shield.svg'),
  path.join(OUT_PUBLIC, 'favicon.svg')
);

// 2. Generate favicon PNGs (32x32 and 180x180) from SVG
const shieldSvg = await fs.readFile(path.join(SRC_BRAND, 'vanguard-shield.svg'));
await sharp(shieldSvg, { density: 300 })
  .resize(32, 32, { fit: 'contain', background: { r: 16, g: 16, b: 20, alpha: 0 } })
  .png()
  .toFile(path.join(OUT_PUBLIC, 'favicon-32x32.png'));

await sharp(shieldSvg, { density: 300 })
  .resize(180, 180, { fit: 'contain', background: { r: 16, g: 16, b: 20, alpha: 1 } })
  .png()
  .toFile(path.join(OUT_PUBLIC, 'apple-touch-icon.png'));

// 3. Generate static seamless 128x128 film-grain WebP (compact payload, no CSS filter animation)
const grainSize = 128;
const grainBuffer = Buffer.alloc(grainSize * grainSize * 4);
let seed = 1337;
for (let i = 0; i < grainSize * grainSize; i++) {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  const val = (seed >>> 24) & 0xff;
  const idx = i * 4;
  grainBuffer[idx] = val;
  grainBuffer[idx + 1] = val;
  grainBuffer[idx + 2] = val;
  grainBuffer[idx + 3] = 255;
}
await sharp(grainBuffer, {
  raw: { width: grainSize, height: grainSize, channels: 4 },
})
  .webp({ quality: 55 })
  .toFile(path.join(OUT_SRC_ASSETS, 'grain.webp'));

// 4. Helper: export responsive WebP & AVIF with explicit watermark/garbled-text crops
async function exportResponsive({ file, outName, crop, widths, maskCorner = false }) {
  const inputPath = path.join(SRC_ART, file);
  let pipeline = sharp(inputPath).extract(crop);

  if (maskCorner) {
    // Sample clean dark background patch right beside the bottom-right sparkle
    // and smoothly composite over the sparkle area (for tall character sheets where
    // cropping vertically would clip boots or horizontally would clip AXIOM's rifle).
    const patchSize = 140;
    const patchLeft = crop.width - 340;
    const patchTop = crop.height - 170;
    const patch = await sharp(inputPath)
      .extract({
        left: crop.left + patchLeft,
        top: crop.top + patchTop,
        width: patchSize,
        height: patchSize,
      })
      .blur(12)
      .toBuffer();

    const baseBuf = await pipeline.toBuffer();
    pipeline = sharp(baseBuf).composite([
      {
        input: patch,
        left: crop.width - 175,
        top: crop.height - 170,
      },
    ]);
  }

  const baseBuffer = await pipeline.toBuffer();

  for (const w of widths) {
    await sharp(baseBuffer)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(path.join(OUT_ASSETS, `${outName}-${w}.webp`));

    await sharp(baseBuffer)
      .resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 50 })
      .toFile(path.join(OUT_ASSETS, `${outName}-${w}.avif`));
  }
  console.log(`Optimized ${file} -> ${outName} (${widths.join(', ')})`);
}

// scene-rooftop-faceoff.png (2752x1536): sparkle at (2592,1375..2687,1471)
// Crop to 2418x1360 (exact 16:9) from top-left to slice out bottom-right sparkle completely
await exportResponsive({
  file: 'scene-rooftop-faceoff.png',
  outName: 'scene-rooftop-faceoff',
  crop: { left: 0, top: 0, width: 2418, height: 1360 },
  widths: [480, 960, 1600],
});

// scene-plaza-hologram.png (2752x1536): sparkle at (2592,1375..2688,1472)
// Crop to 2418x1360 (exact 16:9) from top-left
await exportResponsive({
  file: 'scene-plaza-hologram.png',
  outName: 'scene-plaza-hologram',
  crop: { left: 0, top: 0, width: 2418, height: 1360 },
  widths: [480, 960, 1600],
});

// arena-aerial.png (2752x1536): garbled "SEBA / ABES" roof is at x > 1920, sparkle at (2527, 1301)
// Crop to 1880x1310 from (0, 50) to remove BOTH the garbled ABES roof and the sparkle
await exportResponsive({
  file: 'arena-aerial.png',
  outName: 'arena-aerial',
  crop: { left: 0, top: 50, width: 1880, height: 1310 },
  widths: [480, 960, 1600],
});

// map-hud-minimap.png (2752x1536): sparkle at (2593, 1306..2716, 1470)
// Crop to (30, 0, 2540, 1290) to slice out bottom-right sparkle while retaining compass and pins
await exportResponsive({
  file: 'map-hud-minimap.png',
  outName: 'map-hud-minimap',
  crop: { left: 30, top: 0, width: 2540, height: 1290 },
  widths: [480, 960, 1600],
});

// char-axiom-sheet.png (1792x2400) & char-verda-sheet.png (1792x2400)
// Studio background is uniform dark slate around sparkle (1632,2240..1727,2335); maskCorner preserves boots & rifle barrel
await exportResponsive({
  file: 'char-axiom-sheet.png',
  outName: 'char-axiom',
  crop: { left: 0, top: 0, width: 1792, height: 2400 },
  widths: [640, 1080],
  maskCorner: true,
});

await exportResponsive({
  file: 'char-verda-sheet.png',
  outName: 'char-verda',
  crop: { left: 0, top: 0, width: 1792, height: 2400 },
  widths: [640, 1080],
  maskCorner: true,
});

// 5. Generate 1200x630 Open Graph share image (plaza backdrop + dark gradient + shield + typography SVG overlay)
const ogBackdrop = await sharp(path.join(SRC_ART, 'scene-plaza-hologram.png'))
  .extract({ left: 0, top: 0, width: 2418, height: 1360 })
  .resize(1200, 630, { fit: 'cover', position: 'center' })
  .modulate({ brightness: 0.45 })
  .toBuffer();

const ogOverlaySvg = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="og-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#101014" stop-opacity="0.92" />
      <stop offset="58%" stop-color="#101014" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#101014" stop-opacity="0.35" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#og-grad)" />
  <rect x="64" y="64" width="6" height="502" fill="#FF4655" />
  <text x="96" y="128" fill="#FF4655" font-family="monospace" font-size="20" letter-spacing="5">ECO CLUB × AI DEVELOPER SOCIETY</text>
  <text x="96" y="255" fill="#E7E7EA" font-family="sans-serif" font-weight="900" font-size="92" letter-spacing="3">VANGUARD 1.0</text>
  <text x="96" y="330" fill="#E7E7EA" font-family="sans-serif" font-weight="700" font-size="40" letter-spacing="2">THE ARENA IS CALLING.</text>
  <text x="96" y="378" fill="#9A9AA3" font-family="sans-serif" font-size="26">YOUR IDEAS ARE THE WEAPONS.</text>
  <rect x="96" y="468" width="440" height="2" fill="#34343C" />
  <text x="96" y="518" fill="#9A9AA3" font-family="monospace" font-size="20" letter-spacing="3">12 DECEMBER 2026 · ABES ENGINEERING COLLEGE · SQUADS OF 1 TO 3</text>
</svg>
`);

const ogLogo = await sharp(shieldSvg, { density: 300 })
  .resize(130, 136, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

await sharp(ogBackdrop)
  .composite([
    { input: ogOverlaySvg, top: 0, left: 0 },
    { input: ogLogo, top: 72, left: 1006 },
  ])
  .jpeg({ quality: 88 })
  .toFile(path.join(OUT_PUBLIC, 'og-image.jpg'));

console.log('Generated OG image and favicons.');

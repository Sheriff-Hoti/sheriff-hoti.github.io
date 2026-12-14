// Dithered two-tone portrait, ported from twoism's scripts/create-portrait.ts + scripts/lib/dither.ts.
// Uses ImageMagick instead of sharp. A PNG with a transparent background keeps only the person,
// like the original; an opaque photo is dithered edge to edge (twoism's macOS-only cutout is skipped).
// Usage: node scripts/create-portrait.mjs photo.png
import { execFileSync } from 'node:child_process';

const SIZE = 192;
const SCALE = 3;
const NEIGHBORS = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
const STYLES = [
  { name: 'light', ink: [82, 96, 119], amount: (b) => 0.08 + 0.92 * (1 - b) ** 0.8 },
  { name: 'dark', ink: [159, 176, 224], amount: (b) => 0.08 + 0.55 * b },
];

const [input] = process.argv.slice(2);
if (!input) {
  console.log('Usage: node scripts/create-portrait.mjs <photo>');
  process.exit(1);
}

const square = [input, '-auto-orient', '-resize', `${SIZE}x${SIZE}^`, '-gravity', 'center', '-background', 'none', '-extent', `${SIZE}x${SIZE}`];
const raw = (args) => new Uint8Array(execFileSync('magick', [...square, ...args, '-depth', '8', 'gray:-']));
const gray = raw(['-background', 'white', '-flatten', '-colorspace', 'gray']);
const alpha = raw(['-alpha', 'extract']); // all white when the photo has no alpha
const inside = alpha.map((v) => (v >= 128 ? 1 : 0));
if (gray.length !== SIZE * SIZE || alpha.length !== SIZE * SIZE) throw new Error('Unexpected raw image size');

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const tones = gray.filter((_, i) => inside[i]).sort();
const low = tones[Math.floor(tones.length * 0.02)];
const high = tones[Math.floor(tones.length * 0.98)];
const levels = Float32Array.from(gray, (v) => clamp((v - low) / Math.max(high - low, 1), 0, 1));

for (const { name, ink: [r, g, b], amount } of STYLES) {
  const values = levels.map(amount);
  const pixels = new Uint8Array(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = y * SIZE + x;
      if (!inside[i]) continue;
      const on = values[i] >= 0.5 ? 1 : 0;
      if (on) pixels.set([r, g, b, 255], i * 4);
      const error = (values[i] - on) / 8; // Atkinson: spread 6/8 of the error
      for (const [dx, dy] of NEIGHBORS) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < SIZE && ny < SIZE) values[ny * SIZE + nx] += error;
      }
    }
  }
  const out = `public/portrait-${name}.webp`;
  execFileSync('magick', ['-size', `${SIZE}x${SIZE}`, '-depth', '8', 'rgba:-', '-filter', 'point', '-resize', `${SIZE * SCALE}x`, '-define', 'webp:lossless=true', out], { input: pixels });
  console.log(`Created ${out}`);
}

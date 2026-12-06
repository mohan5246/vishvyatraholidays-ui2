// Copies the photos, logo and package data UI2.0 uses from the interim site clone
// (vishvyatra-pages) into this project. Astro then converts and resizes the photos at build time.
// Usage: npm run images  [-- <path to vishvyatra-pages>]
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2] ?? path.resolve('..', 'vishvyatra-pages');
const up = path.join(src, 'wp-content', 'uploads');
const root = process.cwd();

// target file (under src/assets/photos) <- source path (under wp-content/uploads)
const photos = {
  // Boarding passes (trending tours)
  'trend-france.jpg': '2021/02/post_01.jpg',
  'trend-singapore.jpg': '2021/03/asia-tours.jpg',
  'trend-south-africa.jpg': '2021/02/post_06.jpg',
  'trend-italy.jpg': '2021/02/post_05.jpg',
  'trend-thailand.jpg': '2021/03/thailand-tours.jpg',
  'trend-malaysia.jpg': '2021/03/malaysia-tours.jpg',
  // Luggage tags (trip themes)
  'theme-family.jpg': '2021/02/family-trips.jpg',
  'theme-educational.jpg': '2021/02/edcational.jpg',
  'theme-cruise.png': '2021/02/cruise-packages.png',
  'theme-adventure.jpg': '2021/02/adventure-tours.jpg',
  'theme-honeymoon.jpg': '2021/02/honeymoon-1.jpg',
  // Gallery: VishvYatra's own trip photographs
  'trip-group-castle.jpg': '2021/03/gallery-1.jpg',
  'trip-boat.jpg': '2022/01/gall13.jpg',
  'trip-honeymoon-room.jpg': '2022/01/gall8.jpg',
  'trip-beach-group.jpg': '2021/03/gallery-8.jpg',
  'trip-temple-group.jpg': '2022/01/gall12.jpg',
  'trip-rocks.jpg': '2021/03/gallery-2.jpg',
};

const outDir = path.join(root, 'src', 'assets', 'photos');
fs.mkdirSync(outDir, { recursive: true });
for (const [to, from] of Object.entries(photos)) {
  fs.copyFileSync(path.join(up, from), path.join(outDir, to));
}
console.log(`copied ${Object.keys(photos).length} photos`);

// Favicons
const pub = path.join(root, 'public');
fs.mkdirSync(pub, { recursive: true });
fs.copyFileSync(path.join(up, '2021/02/cropped-vishv-holidays-faveicon-32x32.jpg'), path.join(pub, 'favicon-32.jpg'));
fs.copyFileSync(path.join(up, '2021/02/cropped-vishv-holidays-faveicon-180x180.jpg'), path.join(pub, 'apple-touch-icon.jpg'));
fs.copyFileSync(path.join(src, 'googlec9adfb5f6b863593.html'), path.join(pub, 'googlec9adfb5f6b863593.html'));

// Package catalogue, with the broken characters (U+FFFD) repaired
const raw = JSON.parse(fs.readFileSync(path.join(src, 'plugin', 'packages.json'), 'utf8'));
const list = Array.isArray(raw) ? raw : raw.packages;
const fix = (s) => typeof s === 'string'
  ? s.replace(/\s�\s/g, ' – ').replace(/(\w)�(s|t|ll|re|ve|d)\b/g, '$1’$2').replace(/�/g, '–').replace(/\s+/g, ' ').trim()
  : s;
const clean = list.map((p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, Array.isArray(v) ? v : fix(v)])));
fs.mkdirSync(path.join(root, 'src', 'data'), { recursive: true });
fs.writeFileSync(path.join(root, 'src', 'data', 'packages.json'), JSON.stringify(clean, null, 1));
console.log(`wrote ${clean.length} packages`);

// Destination and tour data now come from scripts/import-content.mjs (npm run content).

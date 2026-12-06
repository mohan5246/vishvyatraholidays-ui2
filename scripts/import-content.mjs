// Imports tour and destination content from the interim static site (vishvyatra-pages) into
// src/data/*.json, and converts the images those pages use into WebP under public/img/.
//
//   npm run content  [-- <path to vishvyatra-pages>]
//
// Inputs:  <site>/<slug>/index.html (old WordPress pages, static copies)
//          docs/site-audit-2026-11-21/all-urls.csv (the list of 456 package posts)
// Outputs: src/data/tours.json         one record per package (itinerary, duration, places, images)
//          src/data/listings.json      destination, region and India-region pages and what they list
//          public/img/tours/*.webp     card (600w), hero (1400w) and up to 3 gallery images per tour
//          public/img/places/*.webp    destination banners and region cards
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const site = process.argv[2] ?? path.resolve('..', 'vishvyatra-pages');
const csv = path.resolve('..', 'Vishv_Yatra_Holidays', 'docs', 'site-audit-2026-11-21', 'all-urls.csv');
const root = process.cwd();
const out = (...p) => path.join(root, ...p);

// ---------- helpers ----------
const read = (slug) => {
  const f = path.join(site, slug, 'index.html');
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
};
const decode = (s) => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#039;|&apos;/g, '’').replace(/�/g, '–');
const text = (html) => decode(html.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
const tidy = (s) => s
  .replace(/\s+([,.;:!?])/g, '$1')
  .replace(/\s{2,}/g, ' ')
  .replace(/\baslo\b/g, 'also')
  .replace(/\bTaylor[- ]made\b/gi, 'Tailor-made')
  .trim();
const titleCase = (s) => s.replace(/\b([a-z])([a-z]*)/g, (m, a, b) => (['and', 'of', 'with', 'the', 'to', 'in', 'on', 'a', 'for'].includes(m) ? m : a.toUpperCase() + b));
const upPath = (src) => {
  const m = src.match(/\/wp-content\/uploads\/(.+?)(?:\?.*)?$/);
  return m ? path.join(site, 'wp-content', 'uploads', decodeURIComponent(m[1])) : null;
};
// Prefer the full-size original over WordPress' resized copies (name-400x284.jpg).
const original = (file) => {
  if (!file) return null;
  const full = file.replace(/-\d+x\d+(\.\w+)$/, '$1');
  if (full !== file && fs.existsSync(full)) return full;
  return fs.existsSync(file) ? file : null;
};
const mainOf = (h) => {
  const a = h.indexOf('id="main-content"');
  const b = h.indexOf('id="main-footer"');
  return h.slice(a > 0 ? a : 0, b > 0 ? b : undefined).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<form[\s\S]*?<\/form>/g, '');
};
const imgs = (html) => [...html.matchAll(/<img[^>]*?src="([^"]+)"[^>]*>/g)].map((m) => m[1]).filter((s) => /wp-content\/uploads/.test(s));

const done = new Map();
async function webp(srcFile, dest, width, quality = 72) {
  const key = `${dest}`;
  if (done.has(key)) return done.get(key);
  const file = original(srcFile);
  if (!file) { done.set(key, null); return null; }
  const abs = out('public', dest);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  let meta;
  try {
    if (!fs.existsSync(abs)) {
      await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(abs);
    }
    meta = await sharp(abs).metadata();
  } catch (e) {
    console.warn('  image failed', path.basename(file), e.message);
    done.set(key, null);
    return null;
  }
  const r = { src: '/' + dest.replace(/\\/g, '/'), w: meta.width, h: meta.height };
  done.set(key, r);
  return r;
}
async function sizeOf(file) {
  try { const m = await sharp(original(file)).metadata(); return m.width ?? 0; } catch { return 0; }
}

// ---------- 1. Tours (all package posts listed in the audit) ----------
const posts = fs.readFileSync(csv, 'utf8').split(/\r?\n/)
  .filter((l) => l.startsWith('post,'))
  .map((l) => l.split(',')[1].replace(/^https?:\/\/[^/]+\//, '').replace(/\/$/, ''))
  .filter(Boolean)
  // WordPress also stored the five trip-theme pages as posts; they are pages, not tours.
  .filter((s) => !['adventure-tours', 'cruise-packages', 'educational-tours', 'family-tours', 'honey-moon-packages'].includes(s));

const BOILER = /extremely delighted to introduce you|constantly evolved|VishvYatra Holidays major strength/i;
const tours = [];
let n = 0;
for (const slug of posts) {
  const h = read(slug);
  if (!h) { console.warn('missing page', slug); continue; }
  const m = mainOf(h);
  const title = tidy(text((m.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] ?? slug));

  const ov = text((m.match(/Duration\s*:([\s\S]*?)<\/p>/i) || [])[0] ?? '');
  const dm = ov.match(/(\d{1,2})\s*Nights?\s*(?:\/|&|and|-)?\s*(\d{1,2})\s*Days?/i);
  const nights = dm ? Number(dm[1]) : null;
  const days = dm ? Number(dm[2]) : null;
  const places = tidy((ov.match(/Destinations?\s*:\s*([^\n]+)/i) || [])[1] ?? '')
    .split(/\s*,\s*/).map((s) => s.trim()).filter((s) => s && s.length < 60);

  // Overview paragraphs other than the company boilerplate (rare, but some tours have one).
  const intro = [...(m.split(/Duration\s*:/i)[1] ?? '').split(/et_pb_accordion|<h4>Duration/)[0].matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .map((p) => tidy(text(p[1]))).filter((p) => p.length > 60 && !BOILER.test(p) && !/^Destinations?\s*:/i.test(p));

  const itinerary = [...m.matchAll(/<h5 class="et_pb_toggle_title">([\s\S]*?)<\/h5>\s*<div class="et_pb_toggle_content[^"]*">([\s\S]*?)<\/div>\s*<!-- \.et_pb_toggle_content/g)]
    .map(([, t, body]) => {
      const head = tidy(text(t));
      const dmm = head.match(/^Day\s*0?(\d+)\s*[:–-]?\s*(.*)$/i);
      const paras = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((p) => tidy(text(p[1]))).filter(Boolean);
      return { day: dmm ? Number(dmm[1]) : null, title: dmm ? dmm[2] : head, text: paras.length ? paras : [tidy(text(body))].filter(Boolean) };
    });

  // Images: featured (post header) + content images.
  const featured = (h.match(/et_post_meta_wrapper[\s\S]*?<img[^>]*?src="([^"]+)"/) || [])[1];
  const content = imgs(m);
  const all = [...new Set([featured, ...content].filter(Boolean))].map(upPath).filter(Boolean).map(original).filter(Boolean);
  const widths = await Promise.all(all.map(sizeOf));
  const ranked = all.map((f, i) => ({ f, w: widths[i] })).filter((x) => x.w >= 280);
  const cardSrc = original(upPath(featured ?? '')) ?? ranked[0]?.f;
  const big = [...ranked].sort((a, b) => b.w - a.w);
  const heroSrc = big.find((x) => x.f !== cardSrc && x.w >= 700)?.f ?? big[0]?.f ?? cardSrc;
  const gallerySrcs = ranked.map((x) => x.f).filter((f) => f !== heroSrc && f !== cardSrc).slice(0, 3);

  const card = cardSrc ? await webp(cardSrc, `img/tours/${slug}-card.webp`, 600) : null;
  const hero = heroSrc ? await webp(heroSrc, `img/tours/${slug}-hero.webp`, 1400) : null;
  const gallery = (await Promise.all(gallerySrcs.map((f, i) => webp(f, `img/tours/${slug}-g${i + 1}.webp`, 900, 68)))).filter(Boolean);

  tours.push({ slug, title, nights, days, places, intro, itinerary, card, hero, gallery });
  if (++n % 50 === 0) console.log(`  tours: ${n}/${posts.length}`);
}

// ---------- 2. Listing pages (countries, regions, India regions) ----------
const dirs = fs.readdirSync(site, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const tourSet = new Set(tours.map((t) => t.slug));
const REGIONS = ['africa-tour-packages', 'america-tour-packages', 'asia-tour-packages', 'europe-tour-packages', 'middle-east', 'island-tour-packages', 'pacific-tour-packages'];
const INDIA = ['south-india-tour-packages', 'north-india-tour-packages', 'east-india-tour-packages', 'west-india-tour-packages'];
const listingSlugs = dirs.filter((d) => (/-tour-packages$/.test(d) || d === 'middle-east') && !tourSet.has(d));

const listings = {};
for (const slug of listingSlugs) {
  const h = read(slug);
  if (!h) continue;
  const m = mainOf(h);
  const heading = tidy(text((m.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/) || [])[1] ?? slug));
  const links = [...new Set([...m.matchAll(/href="(?:https?:\/\/(?:www\.)?vishvyatraholidays\.com)?\/([a-z0-9-]+)\/"/g)].map((x) => x[1]))];
  const bannerFile = original(upPath(imgs(m)[0] ?? ''));
  const banner = bannerFile && (await sizeOf(bannerFile)) >= 1000 ? await webp(bannerFile, `img/places/${slug}.webp`, 1600, 70) : null;
  const kind = REGIONS.includes(slug) ? 'region' : INDIA.includes(slug) ? 'india' : 'country';
  const entry = { slug, title: titleCase(heading.replace(/\s+/g, ' ')), kind, banner, tours: links.filter((l) => tourSet.has(l)), children: [] };

  if (kind === 'region') {
    // Region pages show a card per country: a link wrapping its image (the link comes first; the
    // image before it belongs to the previous card or the page banner).
    const cards = [...m.matchAll(/href="(?:https?:\/\/(?:www\.)?vishvyatraholidays\.com)?\/([a-z0-9-]+-tour-packages|middle-east)\/"(?:(?!href=)[\s\S]){0,800}?<img[^>]*?src="([^"]+)"/g)];
    for (const [, child, src] of cards) {
      if (child === slug || entry.children.some((c) => c.slug === child)) continue;
      const img = await webp(upPath(src), `img/places/${child}-card.webp`, 600);
      entry.children.push({ slug: child, image: img });
    }
    for (const l of links.filter((l) => /-tour-packages$/.test(l) && l !== slug && !REGIONS.includes(l) && !INDIA.includes(l))) {
      if (!entry.children.some((c) => c.slug === l)) entry.children.push({ slug: l, image: null });
    }
  }
  listings[slug] = entry;
}
// Countries the old region pages forgot to list still need a region: record the gaps.
const inRegion = new Set(Object.values(listings).flatMap((l) => l.children.map((c) => c.slug)));
const orphans = Object.values(listings).filter((l) => l.kind === 'country' && !inRegion.has(l.slug)).map((l) => l.slug);

fs.writeFileSync(out('src', 'data', 'tours.json'), JSON.stringify(tours));
fs.writeFileSync(out('src', 'data', 'listings.json'), JSON.stringify(listings, null, 1));
const noIt = tours.filter((t) => !t.itinerary.length).map((t) => t.slug);
const noImg = tours.filter((t) => !t.card).map((t) => t.slug);
console.log(`tours: ${tours.length} (${noIt.length} without itinerary, ${noImg.length} without image)`);
console.log(`listings: ${Object.keys(listings).length} · countries not under any region: ${orphans.join(', ') || 'none'}`);
if (noIt.length) console.log('  no itinerary:', noIt.slice(0, 20).join(', '));

// ---------- 3. Testimonials (141 single-review pages -> one list) ----------
const testimonials = [];
const tDir = path.join(site, 'testimonial');
for (const slug of fs.existsSync(tDir) ? fs.readdirSync(tDir) : []) {
  const h = read(path.join('testimonial', slug));
  if (!h) continue;
  const name = tidy(text((h.match(/<h1 class="entry-title">([\s\S]*?)<\/h1>/) || [])[1] ?? ''));
  const body = (h.match(/<div class="entry-content">([\s\S]*?)<\/div>\s*<!-- \.entry-content/) || [])[1] ?? '';
  const quote = [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((p) => tidy(text(p[1]))).filter(Boolean).join('\n\n') || tidy(text(body));
  if (name && quote) testimonials.push({ slug, name, quote });
}
fs.writeFileSync(out('src', 'data', 'testimonials.json'), JSON.stringify(testimonials, null, 1));
console.log(`testimonials: ${testimonials.length}`);

// ---------- 4. Images used by the profile, service, theme and gallery pages ----------
// Every content image of each page, full size where available; templates pick from these.
const PAGES = ['about-us', 'ceo-managing-director-message', 'mice', 'trade-fair', 'destination-wedding', 'transport',
  'visa-services', 'air-ticketing', 'forex-trading-services', 'eventz', 'overseas-education', 'security-service',
  'insurance-investments', 'packers-movers', 'family-tours', 'educational-tours', 'cruise-packages', 'adventure-tours',
  'honey-moon-packages', 'gallery', 'holidays', 'travel-services', 'luxury-tours', 'taylor-made-tours'];
const SKIP = /(map|phone|email|icon\d*|logo|faveicon|ajax-loader|Security-Services-Gallery)[^/]*$/i;
const media = {};
for (const page of PAGES) {
  const h = read(page);
  if (!h) continue;
  const files = [...new Set(imgs(mainOf(h)).map(upPath).map(original).filter(Boolean))].filter((f) => !SKIP.test(f));
  media[page] = [];
  for (const f of files) {
    const w = await sizeOf(f);
    if (w < 250) continue;
    const name = path.basename(f).replace(/\.[^.]+(\.[^.]+)?$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const img = await webp(f, `img/pages/${page}/${name}.webp`, page === 'gallery' ? 1000 : 1400, 70);
    if (img) media[page].push({ ...img, name });
  }
}
fs.writeFileSync(out('src', 'data', 'media.json'), JSON.stringify(media, null, 1));
console.log('page media:', Object.entries(media).map(([k, v]) => `${k}:${v.length}`).join(' '));

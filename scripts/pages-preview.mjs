// Turns a normal build (dist/) into a client preview that works under a sub-path, such as
// GitHub Pages at https://<user>.github.io/<repo>/.
//
//   node scripts/pages-preview.mjs /<repo>
//
// - Prefixes every root-relative URL (href, src, srcset, action, poster, meta refresh, CSS url())
//   with the sub-path.
// - Adds <meta name="robots" content="noindex, nofollow"> to every page, so search engines don't
//   index the preview as a copy of vishvyatraholidays.com.
// The production build does not use this script.
import fs from 'node:fs';
import path from 'node:path';

const base = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^\/[A-Za-z0-9._-]+$/.test(base)) {
  console.error('Usage: node scripts/pages-preview.mjs /<repo-name>');
  process.exit(1);
}
const dist = path.resolve('dist');

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

// "/x" but not "//x" (protocol-relative) and not already prefixed.
const root = `/(?!/|${base.slice(1)}/)`;
const fixHtml = (s) => s
  .replace(new RegExp(`(\\s(?:href|src|action|poster|data-src)=["'])${root}`, 'g'), `$1${base}/`)
  .replace(/(\ssrcset=["'])([^"']*)/g, (_, a, v) => a + v.replace(new RegExp(`(^|,\\s*)${root}`, 'g'), `$1${base}/`))
  .replace(new RegExp(`(content=["']\\d+;\\s*url=)${root}`, 'gi'), `$1${base}/`)
  .replace(new RegExp(`url\\((["']?)${root}`, 'g'), `url($1${base}/`)
  .replace(/<head>/i, '<head><meta name="robots" content="noindex, nofollow">');
const fixCss = (s) => s.replace(new RegExp(`url\\((["']?)${root}`, 'g'), `url($1${base}/`);

let n = 0;
for (const f of walk(dist)) {
  const ext = path.extname(f);
  if (ext !== '.html' && ext !== '.css') continue;
  const before = fs.readFileSync(f, 'utf8');
  let after = ext === '.html' ? fixHtml(before) : fixCss(before);
  // Astro's redirect pages have no <head>: add the noindex tag after <title> instead.
  if (ext === '.html' && !/name="robots"/.test(after)) after = after.replace(/<\/title>/i, '</title><meta name="robots" content="noindex, nofollow">');
  if (after !== before) { fs.writeFileSync(f, after); n++; }
}
fs.writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
fs.rmSync(path.join(dist, '_redirects'), { force: true }); // GitHub Pages ignores it
console.log(`preview: rewrote ${n} files for ${base}/`);

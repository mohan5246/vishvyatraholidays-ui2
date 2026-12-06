// The tour catalogue. Pages read tours and destinations only through these helpers, so the
// source (JSON imported from the old site by scripts/import-content.mjs) can later become an
// API or CMS without touching the pages.
import toursRaw from './tours.json';
import listingsRaw from './listings.json';
import packagesRaw from './packages.json';
import { places } from './places';

export type Img = { src: string; w: number; h: number };
export type Day = { day: number | null; title: string; text: string[] };
export type Tour = {
  slug: string;
  title: string;
  nights: number | null;
  days: number | null;
  places: string[];
  intro: string[];
  itinerary: Day[];
  card: Img | null;
  hero: Img | null;
  gallery: Img[];
};
export type Listing = {
  slug: string;
  title: string;
  kind: 'region' | 'india' | 'country';
  banner: Img | null;
  tours: string[];
  children: { slug: string; image: Img | null }[];
};

// Tours the client asked to drop (duplicates). Their old URLs 301 to the kept tour (src/data/redirects.ts).
export const RETIRED_TOURS = new Set(['happening-hong-kong-with-jeju-islands']);

export const tours = (toursRaw as Tour[]).filter((t) => !RETIRED_TOURS.has(t.slug));
export const listings = Object.fromEntries(
  Object.entries(listingsRaw as Record<string, Listing>).map(([k, l]) => [k, { ...l, tours: l.tours.filter((s) => !RETIRED_TOURS.has(s)) }]),
) as Record<string, Listing>;
const bySlug = new Map(tours.map((t) => [t.slug, t]));
const themesBySlug = new Map((packagesRaw as { slug: string; themes: string[] }[]).map((p) => [p.slug, p.themes]));

export const REGIONS = ['asia-tour-packages', 'europe-tour-packages', 'middle-east', 'africa-tour-packages', 'island-tour-packages', 'pacific-tour-packages', 'america-tour-packages'];
export const INDIA = ['south-india-tour-packages', 'north-india-tour-packages', 'east-india-tour-packages', 'west-india-tour-packages'];

export const tour = (slug: string) => bySlug.get(slug);
export const listing = (slug: string) => listings[slug];
export const placeName = (slug: string) => places[slug]?.name ?? listings[slug]?.title.replace(/ Tour Packages$/i, '') ?? slug;
export const href = (slug: string) => `/${slug}/`;

/** "05 Nights / 06 Days" */
export function duration(t: Pick<Tour, 'nights' | 'days'>) {
  if (!t.days) return 'Flexible';
  const p = (n: number) => String(n).padStart(2, '0');
  return t.nights != null ? `${p(t.nights)} Nights / ${p(t.days)} Days` : `${p(t.days)} Days`;
}

/** Tours listed on a destination page. For a region: every tour of its countries. */
export function toursOf(slug: string, only?: string[]): Tour[] {
  const l = listings[slug];
  if (!l) return [];
  let slugs = l.kind === 'region' ? [...new Set(l.children.flatMap((c) => listings[c.slug]?.tours ?? []))] : l.tours;
  let list = slugs.map((s) => bySlug.get(s)).filter((t): t is Tour => !!t);
  if (only?.length) {
    const re = new RegExp(only.join('|'), 'i');
    list = list.filter((t) => re.test(`${t.title} ${t.places.join(' ')}`));
  }
  return list;
}

/** Count and day range of a set of tours: { count: 23, days: '4–9 days' }. */
export function summary(list: Tour[]) {
  const d = list.map((t) => t.days).filter((x): x is number => !!x);
  const min = d.length ? Math.min(...d) : null;
  const max = d.length ? Math.max(...d) : null;
  return { count: list.length, days: min && max ? (min === max ? `${min} days` : `${min}–${max} days`) : null };
}

/** Kept for the home page: summary of a listing, optionally narrowed. */
export function destination(slug: string, only?: string[]) {
  const list = toursOf(slug, only);
  return { list, ...summary(list), places: (n = 4, exclude: string[] = []) => topPlaces(list, n, exclude) };
}

/** Most-mentioned places across a set of tours. */
export function topPlaces(list: Tour[], n = 4, exclude: string[] = []): string[] {
  const tally = new Map<string, number>();
  const skip = new Set(exclude.map((e) => e.toLowerCase()));
  for (const t of list) for (const p of t.places) {
    const k = p.trim();
    if (k.length < 3 || skip.has(k.toLowerCase())) continue;
    tally.set(k, (tally.get(k) ?? 0) + 1);
  }
  return [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => k);
}

/** The region a country belongs to (or 'domestic' for India regions). */
export function regionOf(slug: string): string | null {
  if (INDIA.includes(slug)) return 'domestic';
  return REGIONS.find((r) => listings[r]?.children.some((c) => c.slug === slug)) ?? null;
}

/** The destination page a tour is filed under (first country, else India region). */
const homeOf = new Map<string, string>();
for (const l of Object.values(listings)) {
  if (l.kind === 'region') continue;
  for (const s of l.tours) if (!homeOf.has(s) || (listings[homeOf.get(s)!].kind === 'india' && l.kind === 'country')) homeOf.set(s, l.slug);
}
export const listingOf = (tourSlug: string) => homeOf.get(tourSlug) ?? null;
export const isDomestic = (tourSlug: string) => INDIA.includes(homeOf.get(tourSlug) ?? '');

/** Breadcrumb trail for a listing or a tour. */
export function trail(slug: string, isTour = false) {
  const crumbs: { label: string; href: string }[] = [{ label: 'Home', href: '/' }];
  const l = isTour ? listingOf(slug) : slug;
  const top = (s: string | null) => (s && (INDIA.includes(s) || s === 'domestic')) ? { label: 'Domestic Tours', href: '/domestic-tours/' } : { label: 'International Tours', href: '/international-tours/' };
  if (!l) {
    crumbs.push(top(null));
  } else {
    const region = regionOf(l);
    crumbs.push(top(region === 'domestic' ? l : region ?? l));
    if (region && region !== 'domestic') crumbs.push({ label: placeName(region), href: href(region) });
    if (isTour || listings[l]?.kind !== 'region') crumbs.push({ label: placeName(l), href: href(l) });
  }
  return isTour ? crumbs : crumbs.slice(0, -1);
}

/** Other tours from the same destination, then the same region. */
export function related(t: Tour, n = 3): Tour[] {
  const l = listingOf(t.slug);
  const pool = [...(l ? toursOf(l) : []), ...(l && regionOf(l) && regionOf(l) !== 'domestic' ? toursOf(regionOf(l)!) : [])];
  return [...new Map(pool.filter((x) => x.slug !== t.slug).map((x) => [x.slug, x])).values()].slice(0, n);
}

/** Boarding-pass code for a tour or listing. */
export const codeOf = (slug: string) => places[listingOf(slug) ?? slug]?.code ?? places[slug]?.code ?? 'VYH';

/** Tours for the trip-theme pages, picked by title words and the catalogue's theme tags. */
const THEME_RULES: Record<string, { words: RegExp; tags?: string[] }> = {
  'honey-moon-packages': { words: /honeymoon|couple|romantic|romance|paradise|island|maldives|bali|mauritius|seychelles|kashmir|munnar/i },
  'family-tours': { words: /family|legoland|disney|frozen|kids|fun|safari world|sentosa|theme park/i },
  'cruise-packages': { words: /cruise|boat|barge|ferry|backwater|houseboat/i },
  'adventure-tours': { words: /adventure|trek|hik|safari|bike|cycl|glacier|volcano|whale|wild|billing|rafting/i, tags: ['adventure'] },
  'educational-tours': { words: /heritage|histor|museum|culture|ancient|monument|temple|palace|castle|shakespeare|downton/i },
};
export function themeTours(theme: string): Tour[] {
  const rule = THEME_RULES[theme];
  if (!rule) return [];
  return tours.filter((t) => rule.words.test(`${t.title} ${t.places.join(' ')}`) || (rule.tags ?? []).some((g) => themesBySlug.get(t.slug)?.includes(g)));
}

// Distinct tours under India regions vs international destination pages.
const domesticSet = new Set(INDIA.flatMap((l) => listings[l]?.tours ?? []));
const internationalSet = new Set(tours.map((t) => t.slug).filter((s) => !domesticSet.has(s)));
export const counts = { domestic: domesticSet.size, international: internationalSet.size, total: tours.length };

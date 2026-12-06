// Page photos imported from the old site (see scripts/import-content.mjs) and the local photo set.
import type { ImageMetadata } from 'astro';
import raw from './media.json';

export type MImg = { src: string; w: number; h: number; name: string };
const media = raw as Record<string, MImg[]>;

/** Unique photos of one old page, in page order. */
export function pics(key: string): MImg[] {
  return [...new Map((media[key] ?? []).map((m) => [m.src, m])).values()];
}
export const pic = (key: string, name: string) => pics(key).find((m) => m.name === name) ?? null;

const local = import.meta.glob<ImageMetadata>('../assets/photos/*', { eager: true, import: 'default' });
/** A photo from src/assets/photos by file name without extension. */
export function photo(name: string): ImageMetadata | null {
  const hit = Object.entries(local).find(([p]) => p.split('/').pop()!.replace(/\.\w+$/, '') === name);
  return hit ? hit[1] : null;
}

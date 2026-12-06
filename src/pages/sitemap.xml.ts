// sitemap.xml: every built page except thank-you and 404.
import type { APIRoute } from 'astro';
import { tours, listings } from '../data/catalog';
import { services } from '../data/services';
import { branchPages, site } from '../data/site';

const pages = ['', 'about-us', 'ceo-managing-director-message', 'services', 'domestic-tours', 'international-tours', 'gallery', 'contact-us', 'testimonials', 'privacy-policy'];

export const GET: APIRoute = () => {
  const slugs = [...pages, ...Object.keys(listings), ...services.map((s) => s.slug), ...branchPages.map((b) => b.slug), ...tours.map((t) => t.slug)];
  const urls = slugs.map((s) => `<url><loc>${site.url}/${s ? `${s}/` : ''}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};

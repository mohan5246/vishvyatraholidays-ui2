# VishvYatra Holidays – UI 2.0

The new vishvyatraholidays.com, built with Astro as static pages. The look is a faithful port of
the homepage design in `Vishv Yatra Holidays Website-project.zip` (airport theme: departures board,
boarding passes, luggage tags, passport stamps). The content comes from the current site.

**Status:** the landing page is approved and all other pages are built: 556 pages, plus 107 redirects.

## Run it

Needs Node 22+.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/ (also writes dist/_redirects)
npm run preview    # serve dist/
```

## Client preview (GitHub Pages)

Every push to `main` runs `.github/workflows/pages.yml`. It builds the site, then runs
`scripts/pages-preview.mjs`, which makes the links work under `/<repo-name>/` and marks every page
`noindex` so the preview is never indexed as a copy of the real site. The production build is not
affected.

## Pages

| URL | Built from |
|---|---|
| `/` | `src/pages/index.astro` |
| `/<tour-slug>/` (451 tours) | `src/templates/TourPage.astro` + `src/data/tours.json` |
| `/<country>-tour-packages/`, India regions, world regions (69) | `src/templates/ListingPage.astro` + `src/data/listings.json` |
| Services, side lines, trip themes (21) | `src/templates/ServicePage.astro` + copy in `src/data/services.ts` |
| Branch pages (4) | `src/templates/BranchPage.astro` + `branchPages` in `src/data/site.ts` |
| About, MD message, services, domestic, international, gallery, contact, reviews, privacy, thank-you, 404 | `src/pages/*.astro` |
| `/sitemap.xml`, `/robots.txt` | `src/pages/sitemap.xml.ts`, `public/robots.txt` |

`src/pages/[slug].astro` sends each data-driven slug to its template and fails the build if two pages
claim the same URL.

## Where things come from

| What | Source |
|---|---|
| Business facts, contacts, branches | `src/data/site.ts`, taken from `Vishv_Yatra_Holidays/docs/VISHVYATRA_KNOWLEDGE_BASE.md` |
| Tours, destination pages, reviews, page photos | `npm run content` (`scripts/import-content.mjs`) reads the interim site clone `../vishvyatra-pages`. It writes `src/data/{tours,listings,testimonials,media}.json` and images under `public/img/`. |
| Home-page photos, favicons, package theme tags | `npm run images` (`scripts/import-images.mjs`) |
| Service and theme copy | Rewritten for UI 2.0 in `src/data/services.ts` (the old pages read like encyclopaedia entries) |

Import content only from the interim static clone, never from old server backups.

## Old URLs

All 799 URLs from the November 2026 audit (`all-urls.csv`) are covered:

- 551 are built at the same address.
- 107 get a 301, listed in `src/data/redirects.ts`. These cover the study-in-* pages, /eventz/, /holidays/, /tours/, /packages/, /travel-services/, /qr-code/, /videos/, /author/… and the 70 /category/… archives.
- The 141 /testimonial/… pages are caught by a pattern rule.

The build writes `dist/_redirects` (Cloudflare Pages / Netlify syntax) so the host answers with real 301s. Astro also leaves a meta-refresh page at each old address as a fallback.

## Behaviour

- **Enquiry form** (every page):
  - Posts to FormSubmit, which emails ceo@vishvyatraholidays.com. This is the same AJAX setup as nithiyaatechnologies.com.
  - The subject is "Enquiry: <service> – <name>", and the page the enquiry came from is included.
  - If sending fails, the form offers a WhatsApp link with the details filled in. Without JavaScript it posts normally and lands on /thank-you/.
  - **FormSubmit must be activated once.** The first submission sends an "Activate Form" email to ceo@. Click it. FormSubmit then offers a random alias string that can replace the address in the form action, so the address is not in the page source.
- **Prices:** never shown. Every tour says "Price on request" and its Get a Quote button prefills the form.
- **Destination pages:** a length filter (up to 5 days / 6–9 / 10+). Without script, every tour is shown.

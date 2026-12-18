# Samantha Myers portfolio

[me.samanthamyers.au](https://me.samanthamyers.au) is a static Astro 7 site with Svelte and TypeScript. For local development, verification and GitHub Pages, see [SETUP.md](../SETUP.md).

## Content map

Paths below start in `tasty-trappist/src/`.

| Change | Source | Where to check it |
| --- | --- | --- |
| Current role and availability | `data/employment.ts` | Home intro and current links, ticker, Work, résumé and profile. The Home intro also names the job title in `pages/index.astro`. |
| Past roles, achievements, contact details and capabilities | `data/career.ts` | `components/Timeline.astro`, `/work/`, `/resume/`, `/profile.json` and Contact. The timeline shows summaries; print uses achievement bullets. |
| Employer logos | `components/Timeline.astro` maps employer IDs to files in `public/` | Expand each employer on Work. The home timeline shows the first three. |
| Projects | `data/projects.ts` | `/projects/` lists the catalogue. `pages/projects/[slug].astro` generates each story. `components/Showcase.astro` shows the first three on Home. |
| Interactive demos | `components/ProjectFeature.astro`, `ProjectDemo.svelte`, `PhonePair.astro`, `phoneMotion.ts` and `Labs.astro` | Check the relevant Home, project and `/lab/` views. Keep the phone model attribution in `public/licenses/phone-model.txt`. |
| Field notes | `data/notesFeed.ts` reads the blog at build time and falls back to `data/notes.json` | Home and `/notes/` |
| Portrait and palette | `pages/index.astro`, `components/PixelatedCanvas.svelte` and `components/pixelPalette.ts` | Home uses `public/hero-home.webp`. About uses `public/portrait.webp`. Check Pixel Press in Labs too. |

`/experience/` redirects to `/work/` and `/skills/` to `/work/#capabilities`. Keep those destinations working for existing links. The printable résumé opens separately. The Pastimery subsite has its own layout and styles.

## Shared interactions

`layouts/MainLayout.astro` keeps the header mounted while Astro swaps page content. `styles/page-transitions.css` wipes the viewport at a constant speed. A second request can fetch immediately but waits for the current wipe to finish. Reduced motion swaps without a moving edge.

`styles/global.css` and `components/GridPattern.svelte` draw the grid and grain behind the page. If a line moves with a phone, compare the display with the grid hidden before changing the page stacking order. The model only needs its internal supports when viewed edge-on.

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
| Portrait and palette | `pages/index.astro`, `components/PixelatedCanvas.svelte` and `components/pixelPalette.ts` | Home shows `public/hero-home-pixels.webp` until the canvas is ready; `public/hero-home.webp` supplies the canvas and pointer reveal. About uses `public/portrait.webp`. Check Pixel Press in Labs too. |

`/experience/` redirects to `/work/` and `/skills/` to `/work/#capabilities`. Keep those destinations working for existing links. The printable résumé opens separately. The Pastimery subsite has its own layout and styles.

## Shared interactions

`layouts/MainLayout.astro` keeps the header mounted while Astro swaps page content. `styles/page-transitions.css` wipes the viewport at a constant speed. A second request can fetch immediately but waits for the current wipe to finish. Reduced motion swaps without a moving edge.

`styles/global.css` and `components/GridPattern.svelte` draw the grid and grain behind the page. If a line moves with a phone, compare the display with the grid hidden before changing the page stacking order. The model only needs its internal supports when viewed edge-on.

When changing the Home portrait or its palette, refresh the poster from the ready Home canvas with reduced motion on. Export the transparent canvas and sample it down to one pixel per grid block (50 × 50 for a 500 × 500 source at a block size of 10); save it as lossless WebP. Check a cold load and the pointer reveal together.

## Fonts and link previews

The portfolio and printable résumé use the same self-hosted variable Keelturn Mono in `public/fonts/`. It is a web subset of the [upstream WOFF2](https://github.com/thesammykins/Keelturn-Mono/blob/7185bef47e4da1e72e7ae7a6aaa2713b2a7970ca/fonts/KeelturnMono-VF.woff2), with Latin text, punctuation and common symbols (`U+0000-024F,U+2000-206F,U+20AC,U+2122,U+2190-21FF,U+2212,U+25A0-25FF`). The subset omits the terminal icon glyphs and retains the weight, width and slant axes. Its OFL licence is in `public/font-licenses/keelturn-mono.txt`.

`components/ShareMetadata.astro` keeps each portfolio page’s own title, description and canonical URL, and points Open Graph and X previews at `public/portfolio-banner.jpg`. The JPEG is 1200 × 630 and pairs Keelturn Mono with the homepage’s Sunset portrait. Pastimery keeps its separate fonts and metadata.

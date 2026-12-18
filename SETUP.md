# Build and release the portfolio

Use Node.js 22.23.4 or newer and npm. GitHub Actions uses Node 22. Run these commands from the repository root:

```bash
npm --prefix tasty-trappist ci
npm --prefix tasty-trappist run dev
```

The development server defaults to `http://localhost:4321`. Employer logos and fonts ship with the site. No Logo.dev account or token is required. See the [content map](tasty-trappist/README.md) for data sources and routes.

## Verification

Build the production output before checking it. `astro.config.mjs` writes to the ignored root `docs/` directory. Portal builds with `PORTFOLIO_PORTAL_PREVIEW=1` write to `.amp/preview/` instead, so refreshing the portal alone leaves the deployment checks reading stale files.

```bash
npm --prefix tasty-trappist run build
npm --prefix tasty-trappist run test:content
npm --prefix tasty-trappist run preview
```

The Pages workflow runs `test:content` after the build. It covers autoplay, employment and availability, the résumé, legacy redirects, employer logos, local images and project links. If a check fails, inspect the generated page and its data source. When an intentional redesign changes the contract, update the affected check with approval rather than skipping it or restoring obsolete markup.

For interaction changes, use the built site at desktop, tablet and phone widths. Check Back during a wipe, navigation from a scrolled page, keyboard and outside-click dismissal, and reduced motion. For phone changes, try both Shifts and Visits, drag and flick each device and check the display at rest and edge-on. Open the résumé in a new tab and inspect the A4 print preview after career changes.

Tear is optional and separate from CI. The redesign used `@anomaly/tear` property checks against the phone motion module and Chromium driving the production build. Generate sequences of drags, cancellations and flicks and check both phones settle. Vary the destination and interruption time during navigation and check the final URL, active link, persistent header and viewport scale. Keep temporary models outside tracked source and record the seed and failing sequence for reproduction. Allow time for two 1.92-second wipes per browser trial.

## Deployment

A push to `main` or manual dispatch starts [Deploy to GitHub Pages](.github/workflows/gh-pages.yml). Actions installs locked dependencies, builds and verifies the site, copies the root `CNAME` into `docs/`, and uploads that directory as a Pages artifact. The deploy job publishes the artifact to [me.samanthamyers.au](https://me.samanthamyers.au). There is no separate deployment branch.

Check the workflow for the pushed commit, then verify the changed pages and assets on the custom domain. A successful push alone does not confirm deployment. For domain changes, keep the root `CNAME`, Astro `site`, GitHub Pages settings and DNS in sync.

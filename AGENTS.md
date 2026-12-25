# Samantha Myers portfolio

## Where changes belong

- Work in `tasty-trappist/`. See the [content map](tasty-trappist/README.md) for shared data and [setup guide](SETUP.md) for build and release steps. Keep the site static for GitHub Pages.
- Edit employment and career data before changing individual pages. Check the compact timeline, Work, printable résumé and `/profile.json` together. Keep employer IDs stable for deep links from the atlas.
- Choose projects for the work they show. A public repository is optional. Check the project index, detail page and any shared Home and Labs demos when changing one.
- Keep the mint grid behind content, the Sunset portrait pixels, the persistent header and the viewport-sized pixel wipe. Use the existing design tokens, self-hosted fonts and shared components. Verify light and dark themes, keyboard access and reduced motion.

## Proving work

- After a fix, when anything in the finished result still looks like what Sammy reported, find what causes it before you explain it: hide or remove one part at a time until it goes away. A look alone doesn't show that it's a seam, a rendering quirk or part of the picture. If it has a second cause, fix that too.
- Before you report a visual fix, crop every kind of interactive component out of the finished pages and look at each crop at full size. A whole-page screenshot hides small faults.

## Before release

- A push to `main` deploys the site. Confirm release approval, check the latest base and exercise the built pages. Never commit `docs/` or `.amp/preview/`.
- If routes, content or markup change, compare the generated pages with `tests/content.test.mjs` and update the docs in the same change. Flag stale checks before pushing. Respect the user's restrictions on running or modifying committed checks. A one-off exception does not authorise future changes.
- Keep the Pages verification step intact. Prefer checks of published links, assets and data over styling classes and fixed card counts. Tear and browser recordings complement the deployment checks. See [verification](SETUP.md#verification).

### Orb Preview Portals

When an in-progress build should be reviewed by the user, expose it through an Amp portal so it is reachable outside the orb:

- If `.amp/services.yaml` declares the preview service, run `amp orb services ensure` and share the portal URL it prints.
- For a one-off Astro development preview, start a supervised service from the repository root:
  ```bash
  amp orb service start portfolio-preview --command 'npm --prefix tasty-trappist run dev -- --host 0.0.0.0 --port "$PORT"' --portal
  ```
- To show the built output instead, run `npm --prefix tasty-trappist run build` first, then start `npm --prefix tasty-trappist run preview -- --host 0.0.0.0 --port "$PORT"` as the supervised service command. Amp supplies `$PORT`; preview commands must listen on it.
- If a preview server is already running but has no portal, register it with `amp orb portal 4321 --title 'Portfolio preview'`.
- Share only the exact HTTP(S) portal URL returned by Amp, formatted as `[Portfolio preview](<exact portal URL> "amp-portal")`. Never give the user a `localhost`, `127.0.0.1`, `[::1]`, or direct sandbox-host URL.
- Do not leave preview servers running from a shell command, background process, or tmux; use the supervised service commands above. Include the portal link in the progress update so the user can review the current build.

---

## Standing approvals

- Sammy approved deploying this thread's feedback widget and domain configuration to `me.samanthamyers.au` through `thesammykins/website` on GitHub Pages: “Sweet, I don’t see the widget though so let’s deploy” ([approval in this thread](https://ampcode.com/threads/T-01a1b01e-dc91-7588-b5b2-9885df66e78e)). This approval covers this deployment, not unrelated future releases.
- Sammy approved shipping all committed and uncommitted changes from this portfolio-refresh thread to `thesammykins/website` on `origin/main`: “Ship all committed and uncommitted changes to origin/main. Commit any uncommitted changes before pushing.” Fetch and rebase onto the latest main, run the full test suite before pushing, and ask before resolving substantive conflicts ([approval in this thread](https://ampcode.com/threads/T-01a1b078-a53d-74f1-b390-dca7d12bf42c)). This approval covers this shipment, not unrelated future changes.
- Sammy subsequently approved the autoplay follow-up for the same `origin/main` destination: “Commit and push the autoplay fix” ([approval in this thread](https://ampcode.com/threads/T-01a1b078-a53d-74f1-b390-dca7d12bf42c)). This approval covers the continuous-autoplay and four-second reduced-motion changes, not unrelated future changes.
- Sammy approved committing and pushing the page-transition work to the same `origin/main` destination once satisfied with desktop, tablet and mobile smoothness: “Sweet, make sure that our pixelated transition, whilst slow animates smoothly on web+tablet+mobile, then commit and push when you are satisfied” ([approval in this thread](https://ampcode.com/threads/T-01a1b078-a53d-74f1-b390-dca7d12bf42c)). This approval covers the pixel wipe, persistent header, font stability and associated navigation fixes, not unrelated future changes.

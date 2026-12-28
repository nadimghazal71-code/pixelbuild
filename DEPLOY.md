# Publishing PixelBuild

**Pushing or merging into main automatically deploys pixelbuild.ch and www.pixelbuild.ch.** Cloudflare Workers Builds watches the [PixelBuild repository](https://github.com/nadimghazal71-code/pixelbuild). Preview builds are disabled. Use a separate branch for unfinished work.

## Routine updates

Install Git and Node.js. Clone the repository once with `git clone https://github.com/nadimghazal71-code/pixelbuild.git`. You need GitHub write access. No local Cloudflare login is needed for routine updates.

From the repository folder, start with a clean working tree.

```sh
git switch main
git pull --ff-only
```

Make your changes and preview them on desktop and at phone width. Stage the intended files, review the staged diff, then commit and push. For example, for a text change in content.js, run

```sh
git add content.js
git diff --cached
git commit -m "Update homepage text"
git push origin main
```

Check the Cloudflare build for that commit in GitHub or in Workers & Pages → pixelbuild. Confirm the deployment is ready and check [the live site](https://pixelbuild.ch). Tell Nadim what changed. Do not run deploy.cmd after pushing.

## Production configuration

- The production branch is `main`. The Worker is `pixelbuild`.
- The build command is `node scripts/deploy.mjs --dry-run --force`. It prepares the static files in `deploy/public` without uploading them. The force flag skips local branch and sync checks in Cloudflare's checkout.
- The deploy command is `npx --yes wrangler@4.177.0 deploy --config deploy/wrangler.jsonc`. It uploads the prepared site.
- For a local packaging check on clean, synced main, run `node scripts/deploy.mjs --dry-run`.

## Preview on your computer

Any static server works. From the repo folder:

```
npx serve .
```

Then open the address it prints, for example http://localhost:3000. Add `?lang=fr`, `?lang=it` or `?lang=en` to the address to see the other languages.

## Where things are

| What | Where |
| --- | --- |
| All texts (DE, FR, IT, EN) | `content.js`. Change a text in all four languages. |
| Prices | `content.js`. They are final prices: no VAT, because Pixelbuild is not VAT-registered. |
| Homepage layout / design | `index.html`, `home.css`, plus `site.js` or `script.js` |
| Legal notice & privacy | `legal.html` (have legal changes checked) |
| Demos | `projekte/`, plus `sera/`, `demo/` and `mishmish/` where they exist |
| Lebanese page (if on main) | `lb/`. It is not linked from the Swiss page on purpose, so Swiss visitors don't see Lebanese prices. |
| Logo and brand files | `brand/`. Never uploaded. Don't redesign the logo without Nadim. |
| Security headers | `_headers` |
| Cloudflare settings | `wrangler.jsonc`. Don't change it. |

**Cache token:** the pages load files like `home.css?v=13`. When you change a CSS or JS file, raise that number everywhere it appears (for example to `?v=14`). Otherwise visitors' browsers may keep showing the old file.

**Contact form:** it sends to info@pixelbuild.ch through FormSubmit (the endpoint is in `content.js`). WhatsApp: +41 76 794 85 18.

## What gets uploaded

Everything committed in git, **except** `brand/`, `preview/`, `scripts/`, the `.md` files, `deploy.cmd` and `wrangler.jsonc`. A new file must be committed, or it won't go online.

## If something goes wrong

Check the Cloudflare build log for the pushed commit. Fix the issue and push again. If a live change needs to be undone, revert the offending commit on the latest main and push the revert. Coordinate emergency rollbacks with Nadim since the next push publishes main again.

Reserve `deploy.cmd` or `node scripts/deploy.mjs` for coordinated manual recovery if automatic builds are unavailable. Manual uploads require Cloudflare access, `npx wrangler login` and a clean main synced with GitHub. Leave DNS, email routing and unrelated Workers unchanged.

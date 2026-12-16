# Pixelbuild: how to update and deploy pixelbuild.ch

Handover for Astra (and anyone else who updates the site).

## What the site is

- Plain static files: HTML, CSS and JavaScript. There is no build step and no framework.
- The code lives on GitHub in the private repo **nadimghazal71-code/pixelbuild**.
- It runs on **Cloudflare** as a Worker named `pixelbuild`, on pixelbuild.ch and www.pixelbuild.ch.
- **Pushing to GitHub does not change the live site.** Only the deploy command below does.
- Two people deploy, so follow the rules in the next section. Otherwise one person's upload silently wipes out the other person's changes.

## The rules

1. **Only `main` goes live.** Work on a branch if you like, but merge it into `main` before you deploy.
2. **Pull before you start, push before you deploy.** The deploy script refuses to run if your `main` is behind GitHub, or has commits that aren't on GitHub yet.
3. **Commit before you deploy.** The script also refuses if you have uncommitted changes.
4. **Tell Nadim** what you changed and deployed, with a short WhatsApp message.

## One-time setup

You need:

- [Git](https://git-scm.com) and [Node.js](https://nodejs.org) (version 18 or newer).
- **GitHub:** Nadim adds you as a collaborator (repo → Settings → Collaborators). Accept the invitation email.
- **Cloudflare:** Nadim invites your email to his Cloudflare account (Manage account → Members) with a role that can edit Workers. Accept the invitation email.

Then run:

```
git clone https://github.com/nadimghazal71-code/pixelbuild.git
cd pixelbuild
npx wrangler login
```

`wrangler login` opens a browser window. Log in to Cloudflare there and allow access. You only do this once per computer.

## Every time you change something

```
git checkout main
git pull
```

Make your changes, then preview them (see the next section) on desktop **and** on a phone-sized window.

```
git add -A
git commit -m "Say in plain words what changed"
git push
node scripts/deploy.mjs
```

On Windows you can also double-click `deploy.cmd`, which runs the same script.

The script checks the rules above, copies the site into `deploy/public` and uploads it. Then it prints **"Live on https://pixelbuild.ch"**. Open the site on your phone to check it.

- To check without uploading: `node scripts/deploy.mjs --dry-run`
- `--force` skips the git checks. Only use it if Nadim says so.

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

- **"You are on branch …" / "uncommitted changes" / "newer commits on GitHub":** do what the message says, then run the script again.
- **Wrangler says you are not logged in, or "not authorized":** run `npx wrangler login` again. If it still fails, ask Nadim to check your Cloudflare membership.
- **The site looks broken after a deploy:** go back to the last good version and deploy that:

  ```
  git revert HEAD
  git push
  node scripts/deploy.mjs
  ```

  Then tell Nadim. You can also roll back in the Cloudflare dashboard: Workers & Pages → pixelbuild → Deployments.
- **Don't touch:** DNS, email routing, or anything else in the Cloudflare dashboard. Nadim handles those.

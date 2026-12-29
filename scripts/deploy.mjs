// Deploys pixelbuild.ch (Cloudflare Worker "pixelbuild", static files only).
//
//   node scripts/deploy.mjs            checks, builds deploy/public, uploads
//   node scripts/deploy.mjs --dry-run  checks and builds, uploads nothing
//   node scripts/deploy.mjs --force    skips the git checks (only if you know why)
//
// Works on Windows, macOS and Linux. Needs Node 18+ and git. See DEPLOY.md.
import { buildInternational } from "./international.mjs";
import { execSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run"), force = args.has("--force");
const git = (cmd) => execSync(`git ${cmd}`, { cwd: root, encoding: "utf8" }).trim();
const stop = (msg) => { console.error(`\n✋ ${msg}\n`); process.exit(1); };

// Two people deploy this site, so only deploy main, committed and in sync with GitHub.
// Otherwise one person's upload silently removes the other person's changes.
if (!force) {
  const branch = git("rev-parse --abbrev-ref HEAD");
  if (branch !== "main") stop(`You are on branch "${branch}". Deploy only from main: merge your work into main first.`);
  const dirty = git("status --porcelain --untracked-files=no");
  if (dirty) stop(`You have uncommitted changes:\n${dirty}\nCommit them (or undo them) first.`);
  try { git("fetch -q origin main"); } catch { stop("Could not reach GitHub (git fetch failed). Check your internet / GitHub access."); }
  const behind = +git("rev-list --count HEAD..origin/main"), ahead = +git("rev-list --count origin/main..HEAD");
  if (behind) stop(`GitHub has ${behind} newer commit(s) on main. Run "git pull" first, check the site, then deploy.`);
  if (ahead) stop(`You have ${ahead} commit(s) that are not on GitHub yet. Run "git push" first, then deploy.`);
}

// Everything committed in git goes online, except these (kept out of the website on purpose).
const EXCLUDE = [/^brand\//, /^preview\//, /^scripts\//, /^deploy\//, /^\.wrangler\//, /^node_modules\//,
  /^\.git/, /\.md$/i, /^deploy\.cmd$/, /^wrangler\.jsonc$/, /^package(-lock)?\.json$/];
const files = git("ls-files -z").split("\0").filter((f) => f && !EXCLUDE.some((re) => re.test(f)));
if (!files.includes("index.html")) stop("index.html is missing. Are you in the right folder?");

const out = join(root, "deploy");
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "public"), { recursive: true });
for (const f of files) {
  if (!existsSync(join(root, f))) continue; // deleted but not committed yet
  mkdirSync(dirname(join(out, "public", f)), { recursive: true });
  cpSync(join(root, f), join(out, "public", f));
}
buildInternational(join(out, "public"));
cpSync(join(root, "wrangler.jsonc"), join(out, "wrangler.jsonc"));
console.log(`Prepared ${files.length} files in deploy/public (commit ${git("rev-parse --short HEAD")}).`);
if (dryRun) { console.log("Dry run: nothing uploaded."); process.exit(0); }

// Wrangler: a local copy if there is one, otherwise npx downloads it.
const win = process.platform === "win32", bin = win ? "wrangler.cmd" : "wrangler";
const local = [join(root, "node_modules", ".bin", bin), join(homedir(), "Desktop", "talabiyeh", "node_modules", ".bin", bin)].find(existsSync);
const [cmd, cmdArgs] = local ? [local, ["deploy"]] : ["npx", ["--yes", "wrangler@4", "deploy"]];
const r = spawnSync(win ? `"${cmd}"` : cmd, cmdArgs, { cwd: out, stdio: "inherit", shell: win });
if (r.status !== 0) stop("Upload failed (see the wrangler message above). If it says you are not logged in: npx wrangler login");
console.log("\n✅ Live on https://pixelbuild.ch. Open it (and /lb/ if it exists) on your phone to check.");

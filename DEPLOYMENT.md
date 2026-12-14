# Deployment

**Status: not deployed.** Nothing in Cloudflare has been changed. Every step below needs your go-ahead.

## Hosting choice

**Cloudflare Workers, static assets only.** The domain already lives on Cloudflare (nameservers `quinton`/`meilani.ns.cloudflare.com`) and the short links are Cloudflare Redirect Rules, so keeping the site in the same account means:

- Redirect Rules run in Cloudflare's rules phase, **before** the Worker serves any file. Short links keep winning without any code.
- Static asset requests are free on the Workers free plan. No server code runs.
- `wrangler.jsonc` is already configured: `./dist` is served, `404-page` handles misses, and `_headers` sets security and cache headers.
- `npx wrangler deploy --dry-run` passes (185 files, no bindings).

Cloudflare Pages would also work. Workers is where Cloudflare is putting new static-hosting features, so that's what this is configured for.

## Current state of the domain (checked 2 Dec 2026, read-only requests)

| URL | Result |
|---|---|
| `rushabhsingwi.com/` | **522**: proxied, with no origin answering. This is where the site goes. |
| `www.rushabhsingwi.com/*` | 302 → `https://rushabhsingwi.com/*`, path and query preserved |
| `/meets` (and `/meets/`) | 302 → Google Meet room |
| `/insta` | 302 → instagram.com/uniquely_absurd |
| `/li` | 302 → linkedin.com/in/rushabh-singwi |
| `/x` | 302 → x.com/RushabhSingwi |
| `/gh` | 302 → github.com/RushabhSingwi |
| `/yt` | 302 → youtube.com/@rushabhsingwi8875 (**already exists**) |
| `/cal` | **Not created yet.** Should 302 to `https://calendly.com/rushabh-ravi/30min` (added to the site 15 Dec 2026). |

`/linkedin` was removed from the protected list on 15 Dec 2026 (it never had a working rule; `/li` covers LinkedIn).

Observed behaviour:

- Matching is **exact and case-sensitive** (`/MEETS` and `/meets/abc` return 522).
- Short links **drop query strings** (`/insta?utm=a` → profile without `?utm`).
- Rules match on both apex and `www`, and on `http`.
- There's **no catch-all rule on `/`**, which is why the root returns 522. Good: nothing would shadow the site. Please still export the rule list (Rules → Redirect Rules) and check there's no wildcard rule like `/*` or "all incoming requests".

## Protected routes

The site never creates pages at `/meets /cal /insta /li /x /gh /yt`. The list lives in `src/content/profile.ts` (`PROTECTED_ROUTES`), and `npm run build` fails if a built file would collide (`scripts/check-routes.mjs`). The Playwright suite also checks each path returns 404 locally. **When you add a new short link, add it to that list too.**

## Steps to go live (after you approve)

1. **Put the code on GitHub.** `git init`, commit, push. `.gitignore` already excludes `raw pics/`, `concepts/`, `dist/`, `.env*` and HEIC files. Check `git status` before the first commit; no originals should appear.
2. **First deploy to a preview URL.**
   ```sh
   npx wrangler login
   npm run deploy        # builds, checks routes, deploys to https://rushabhsingwi.<account>.workers.dev
   ```
   Look at it on your phone before touching the domain.
3. **Optional: auto-deploy on push.** Workers → your worker → Settings → Builds → connect the repo. Build command `npm run build`, deploy command `npx wrangler deploy`.
4. **Attach the domain.** Workers → `rushabhsingwi` → Settings → Domains & Routes → Add → Custom domain → `rushabhsingwi.com`.
   - The apex currently has a proxied DNS record (it resolves to Cloudflare IPs, origin unknown). Cloudflare won't create the custom-domain record while a conflicting A/AAAA/CNAME exists for the apex. **Note down the existing apex record first** (that's your rollback), then delete it and add the custom domain.
   - **Leave the `www` record and the www → apex rule alone.**
5. **Verify immediately:**
   ```sh
   for p in / /meets /insta /li /x /gh /yt /nope; do printf "%-8s " $p; curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://rushabhsingwi.com$p; done
   curl -sI https://www.rushabhsingwi.com/ | grep -i location
   ```
   Expected: `/` 200, the short links 302 to the same places as before, `/nope` 404 (“This page isn’t in this draft”).

## Recommended (optional) redirect changes

These are suggestions, not done:

- **Create `/cal`:** Rules → Redirect Rules → new rule, hostname is in `rushabhsingwi.com`, `www.rushabhsingwi.com` and URI Path equals `/cal`, Static, 302 to `https://calendly.com/rushabh-ravi/30min`. The site's “30 min with Rushabh” button already links there.
- **Make `www` → apex a 301** once the site is live (permanent is better for search). Keep "preserve query string" on.
- **Consider "preserve query string" on the short links** if you ever share UTM-tagged links.
- **Trailing slashes:** `/meets/` works. Others like `/insta/` weren't tested. Wildcard rules (`/insta*`) would cover both, but would also match `/instagram-anything`; exact matches are the safer default.

## Rollback

- **Bad deploy:** Workers → Deployments → roll back to a previous version, or `npx wrangler rollback`.
- **Domain problem:** remove the custom domain from the Worker and restore the apex DNS record you noted in step 4. Redirect Rules are untouched throughout, so short links keep working even mid-rollback.

## After each birthday

The page updates its draft number by itself. The OG image is a static file, so run `npm run icons` and redeploy to refresh it.

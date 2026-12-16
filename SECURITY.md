# Security policy

## Reporting a vulnerability

Please report security issues privately through GitHub:
**Security → Report a vulnerability** on this repository (private vulnerability reporting).
Do not open a public issue. You should get a first answer within 7 days.

## What protects the site

| Layer | Where | What it stops |
|---|---|---|
| Content allowlist | `src/lib/server/sanitize.ts` | The build fails when an article contains HTML outside a small allowlist: `<script>`, `<iframe>`, `<svg>`, forms, inline styles, `on*` handlers, `javascript:` / `data:` links. Whatever reaches a page is filtered again with the same allowlist. Tests: `tests/sanitize.test.ts`. |
| Link and image rules | `linkProblem` in `src/lib/server/sanitize.ts` | Links in post bodies and in `sources` must be `https://` and show their real destination: `http://`, protocol-relative `//`, URL shorteners, bare IP addresses and punycode (look-alike) domains fail the build. Images must be files on this site; an outside image (tracking pixel) fails the build and is stripped anyway. |
| Upload check | `tests/uploads.test.ts` | `static/images/uploads` (where the CMS stores media, same origin as `/admin/`) may only hold png, jpg, webp, gif or avif files whose bytes match their extension. An SVG or HTML file, even renamed, fails `npm test` and so stops the deploy. |
| Structured data escaping | `src/lib/json-ld.ts` | A title containing `</script>` cannot break out of JSON-LD. |
| Content-Security-Policy | `vite.config.ts` (`csp` option of the SvelteKit plugin) | Browsers only run scripts from this site (and Google's ad hosts once AdSense is on); inline scripts other than SvelteKit's hashed bootstrap are refused; no plugins, no foreign `<base>`, forms post only here or to Buttondown. |
| Build-time validation | `src/lib/server/content.ts` | Unknown categories/tags, reused slugs, mismatched shared fields between languages fail the build. |
| Pinned CMS | `static/admin/index.html` | Sveltia CMS is loaded at a fixed version, so a new upstream release cannot change the admin page silently. Update it deliberately. |
| CI on every push and pull request | `.github/workflows/ci.yml` | Type check, security tests, full build, `npm audit`. |
| CodeQL | `.github/workflows/codeql.yml` | Static analysis of the TypeScript/JavaScript and of the workflows themselves (security-extended queries), weekly and on every change. |
| Dependency review | `.github/workflows/dependency-review.yml` | Pull requests that add a dependency with a known high or critical vulnerability are blocked. |
| Dependabot | `.github/dependabot.yml` | Weekly update PRs for npm packages and GitHub Actions, plus security alerts. |
| Secret scanning + push protection | Repository settings | Pushes containing tokens or keys are rejected. |

## Dependency advisories

CI fails on any `high` or `critical` finding from `npm audit`; Dependabot reports every level and opens fix PRs.
If an advisory ever has to be accepted, list it here with the reason it cannot be reached.

## Limits of a static host

GitHub Pages cannot set HTTP headers or filter traffic. Clickjacking protection (`frame-ancestors`),
HSTS preload, IP blocking, bot filtering and rate limiting need a proxy in front of the site
(for example Cloudflare with WAF and Bot Fight Mode). `robots.txt` only guides crawlers that choose to obey it.

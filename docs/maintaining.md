# Maintaining the site

Notes for whoever writes for and runs Since AI Launched. For what the project is, see the [README](../README.md).

## Run

```
npm install
npm run dev       # edit with live reload
npm run build     # writes the static site to build/
npm test          # content-security tests
npm run preview   # previews the build
```

## Writing a post

### With the CMS (Sveltia CMS)

Open `/admin/` on the site, or `http://localhost:5173/admin/index.html` while `npm run dev` runs.

- **Work with Local Repository** (Chrome or Edge only): edits the files in this folder directly, no sign-in.
  Needs `npm run dev` running and this folder to be a Git repository; pick the project root when asked.
  Commit and push the changes yourself afterwards.
- **Sign In Using Access Token**: commits straight to GitHub. Create a fine-grained token with
  *Contents: read and write* on this repository and paste it there; it stays in that browser only.
- **Sign In with GitHub** is hidden: it needs an OAuth helper, and without one Sveltia CMS sends the sign-in
  to Netlify's, which does not know a site hosted on GitHub Pages. To turn it on, deploy
  [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) on Cloudflare Workers (its README
  lists the GitHub App and the `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `ALLOWED_DOMAINS` variables),
  then put the worker URL in `AUTH_URL` in `scripts/cms-config.mjs` (or `CMS_AUTH_URL`).

The CMS commits to `letuananh30/sinceailaunched` (override with `CMS_REPO=owner/name`, or edit `REPO` in `scripts/cms-config.mjs`).
The CMS form (`static/admin/config.yml`) is generated before every `dev` and `build`, with the category and
tag choices taken from `src/content/*.yml`; run `npm run cms` to regenerate it by hand.

Every post opens with a Vietnamese and an English tab. Leave the title empty in a language that is not
written yet: the post then shows in that language's lists, marked with the language it is written in.

### By hand

Each post is one folder in `src/content/posts/<key>/` with `index.vi.md` and/or `index.en.md`:

```markdown
---
key: ai-and-jobs            # must equal the folder name
title: "..."                # empty = this language is not written yet
slug: ascii-words-with-dashes   # the URL, never change it after publishing
summary: "40-200 characters. Shown under the title, on cards and as the meta description."
takeaways:                  # optional, at most 3: what it means for the reader, shown at the top
  - "..."
category: writing           # an id from src/content/categories.yml
tags: [chatgpt]             # ids from src/content/tags.yml
date: 2026-12-10
updated: 2026-12-20         # optional
featured: true              # shown under "Chọn lọc" / "Editor's picks"
featuredOrder: 1            # optional order among featured posts
draft: false
author: "..."               # optional, shown next to the date
sources:                    # optional, listed at the end; only pages you have opened and read
  - title: "..."
    publisher: "..."
    url: "https://..."
---

Body in Markdown. Use ## headings; three or more produce a table of contents.
A claim backed by a source ends with its number from `sources`, e.g. "... twice as fast [1]."
```

In the body:

- `[1]`, `[2]` … link to that entry of `sources`; the build fails on a number the post does not list.
- A prompt the reader should paste into a chatbot goes in a ```` ```prompt ```` block: it is shown as a
  labelled box with a Copy button, never as a quote. Use `>` only for real quotations.

`key`, `category`, `tags`, `date`, `updated`, `featured`, `featuredOrder`, `draft`, `author` and `sources` are shared: they must be
identical in both files (the CMS keeps them in sync). Images go in `static/images/uploads/`.

What the build refuses, so readers are never tracked or misled:

- Images from other sites: upload them (png, jpg, webp, gif or avif; no SVG) instead of linking them.
- Links that are `http://`, start with `//`, go through a shortener (bit.ly, tinyurl…), point at an IP address
  or use a punycode (`xn--`) domain. Link the real `https://` page, in the body and in `sources`.

The build fails with a message naming the file when a post uses an unknown category or tag, a shared field
differs between languages, a slug is reused, a summary is outside 40-200 characters, or no language has a title.

## Categories and tags

- `src/content/categories.yml`: the menu tree, at most 3 levels. Slugs stay in English in every language.
- `src/content/tags.yml`: flat tags; a tag id must not reuse a category id.

Both can be edited in the CMS under **Danh mục và thẻ**, or by hand. The CMS rewrites the whole file on save
(block style, its own quoting); only the comment block at the top survives, so keep notes there.
The category and tag choices in the post form are generated at build time: after a change, wait for the
deploy and reload the CMS. Renaming or deleting an id that a post still uses makes the build fail
(the deploy stops and the site stays as it was); move those posts first.

## Services (src/lib/config.ts)

Each service stays off until its value is filled in; nothing fake is shown meanwhile.

- **AdSense**: set `adsense.client` (`ca-pub-…`) and the ad unit ids in `adsense.slots`. This turns on the
  AdSense script, the ad units on article pages and the line in `/ads.txt`. For readers in the EU/UK, turn on
  Google's consent message (CMP) in the AdSense dashboard under Privacy & messaging.
- **Newsletter**: set `newsletter.buttondownUsername`. The signup form posts to Buttondown's embed endpoint
  with a `tag` field holding the page language (`vi` / `en`); confirm with a test signup that Buttondown applies
  the tag. Point a Buttondown RSS automation at `/rss.xml` and `/en/rss.xml`.

## Search

`npm run build` runs Pagefind after the site build and writes `build/pagefind/`. Only post bodies are indexed;
`/search/` searches the page language first and also shows posts that exist only in the other language.
Under `npm run dev` the index is built on the fly from the dev server's own pages (`vite-plugin-pagefind-dev.ts`).

## Share images

`/og/<post-key>/<lang>.png` is generated for every post at build time (Satori + Resvg), plus `/og/site/<lang>.png`.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and once a day, then publishes `build/`
to GitHub Pages (Settings → Pages → Source: GitHub Actions).

## Security

See [SECURITY.md](../SECURITY.md) for the checks that run on every change and how to report a vulnerability.

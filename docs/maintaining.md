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

Posts are Markdown files: write them in any editor, run `npm run dev` to see them on the site as you save,
then commit and push. There is no admin page.

### With Obsidian

Open `src/content/posts` as a vault (**Open folder as vault**), not the project root: the root holds
`node_modules`. Vault settings (`.obsidian/`) stay out of Git. Then, once:

- **Settings → Core plugins**: turn on **Templates**; **Settings → Templates**: folder `_templates`,
  date format `YYYY-MM-DD`.
- **Settings → Files and links**: turn off **Use [[Wikilinks]]**, so links are plain Markdown; set
  **Default location for new attachments** to **Same folder as current file** and **New link format** to
  **Relative path to file**.

For a post: create a folder named after the post's `key`, a note in it named `index.vi` (or `index.en`),
then **Insert template** → `bai-viet`. The build reads only `posts/*/index.*.md`, so `_templates/` never
becomes a post. Drag or paste an image into the note: Obsidian saves it in the post's folder and links it
as `![](name.png)`. Fill in the text between `[ ]`: it is what screen readers and search engines read.

### File format

Each post is one folder in `src/content/posts/<key>/` with `index.vi.md` and/or `index.en.md`.
Leave the title empty in a language that is not written yet: the post then shows in that language's lists,
marked with the language it is written in.

```markdown
---
key: ai-and-jobs            # must equal the folder name
title: "..."                # empty = this language is not written yet
slug: ascii-words-with-dashes   # the URL, never change it after publishing
summary: "40-200 characters. Shown under the title, on cards and as the meta description."
takeaways:                  # optional, at most 3: the post's main points, shown at the top as "Những điểm chính"
  - "..."
category: news              # an id from src/content/categories.yml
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
identical in both files.

Images: put the file in the post's own folder and link it by name, `![What it shows](chart.png)`; both
languages can use it. The build copies it into the site with a hashed name. Files in `static/images/uploads/`
still work as `/images/uploads/<name>`.

What the build refuses, so readers are never tracked or misled:

- Images from other sites: save them next to the post (png, jpg, webp, gif or avif; no SVG) instead of
  linking them. An image link to a file that is missing, in another folder, or in another format also fails,
  and so does Obsidian's `![[image.png]]` syntax.
- Any file next to a post other than its Markdown and those image formats (checked by `npm test`, from the
  file's bytes, so an SVG renamed `.png` is caught).
- Links that are `http://`, start with `//`, go through a shortener (bit.ly, tinyurl…), point at an IP address
  or use a punycode (`xn--`) domain. Link the real `https://` page, in the body and in `sources`.

The build fails with a message naming the file when a post uses an unknown category or tag, a shared field
differs between languages, a slug is reused, a summary is outside 40-200 characters, or no language has a title.

## Categories and tags

- `src/content/categories.yml`: the menu tree, at most 3 levels. Slugs stay in English in every language.
- `src/content/tags.yml`: flat tags; a tag id must not reuse a category id.

Edit both by hand. Renaming or deleting an id that a post still uses makes the build fail
(the deploy stops and the site stays as it was); move those posts first.

## My Feed

`/feed/` shows the photos listed in `src/content/feed/feed.yml`, in file order; the notes at the top of that file
explain its fields. An entry is a group of photos under one caption; `rows` sets how they are arranged. To add
one, put the photos in `src/content/feed/` and write the caption in both languages.
`npm test` refuses a photo that still carries EXIF data, because a phone writes the place it was taken there.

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

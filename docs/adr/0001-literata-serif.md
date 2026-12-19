# ADR 0001: Literata for headlines and article text

- **Status:** accepted, 19 Dec 2026
- **Approved by:** Lê Tuấn Anh (tech lead), 19 Dec 2026, including the exception below
- **Review on:** December 2027, when the exception expires

## Decision

Headlines and article text use **Literata** (variable, weights 200–900, upright and italic). The interface,
cards and the logo keep **Be Vietnam Pro**. Noto Serif is removed.

The author's criteria were: rank, comfort in long reading, fit with the content (scholarly yet friendly), and
harmony with the Cloud Dancer palette and the page as a whole. Eleven fonts with Vietnamese support were rendered
on the live pages before the choice; the comparison and sources are in the conversation that led here.

## Component

| Field | Value |
|---|---|
| Packages | `@fontsource-variable/literata` 5.3.1 (served to readers), `@fontsource/literata` 5.3.1 (static woff, build time only, for the share images) |
| Tier | Feature: replacing it is a change of one CSS token and two imports |
| Releases | Static website: the font files are distributed to readers' browsers |
| License | OFL-1.1, read from `LICENSE` in both packages at 5.3.1. No Reserved Font Name is declared |
| Dependency tree | None: neither package has dependencies. Bundled files are woff2 (variable) and woff (static) font subsets |
| Port | The `--font-serif` token in `src/lib/styles/app.css`; components use `font-serif`, never the family name |

## Gates

| Gate | Result |
|---|---|
| License | Pass: OFL-1.1 is the "font mở" kind, allowed for fonts |
| Tree | Pass: no dependencies |
| Health or font floor | **Fail, under exception.** Vietnamese and Latin are covered (checked on the rendered pages) and the files are self-hosted, but the upstream repository `googlefonts/literata` was archived on 19 May 2023 after release 3.103. Since then `google/fonts` has changed only metadata for the family |
| Security or font floor | Same as above |

## Exception

- **What:** Literata is used although its upstream repository is archived.
- **Risk:** a defect in the font (a wrong glyph or mark) will not be fixed upstream. The Vietnamese text of the
  current posts renders correctly, and a font file runs no code.
- **Expires:** December 2027.
- **Removal plan:** switch `--font-serif` to Source Serif 4 (`adobe-fonts/source-serif`, active in October 2026),
  re-measure the fallback metrics, and rebuild the share images. About one hour.

## Options compared

Scores are 0/1/2 per group, weighted longevity 30, replaceability 20, quality 25, security 25. Cost is listed apart.

| Option | Longevity | Replaceability | Quality | Security | Score | Cost |
|---|---|---|---|---|---|---|
| Literata (chosen) | 0, upstream archived | 2 | 1 | 1 | 90 | No fee. About 3 hours to adopt |
| Source Serif 4 | 2, repository active | 2 | 1 | 1 | 150 | No fee. About 3 hours to adopt |
| Noto Serif (previous) | 2, repository active | 2 | 1 | 1 | 150 | No fee. Nothing to adopt |

Quality and security score 1 for every font: font projects have no tests, SemVer or security channel, and a
self-hosted font file runs no code.

Literata scores lowest on the dependency criteria and was chosen on the reading and design criteria above. In the
comparison it kept paragraphs at the same length as before (7 lines where Source Serif 4 took 8), and its warm
serif suited the paper-like Cloud Dancer background better than Noto Serif's newspaper look (the author's
judgement on the rendered pages). Google commissioned it in 2015 as the default typeface of Google Play Books,
for long reading on screens.

## Duties

- **Attribution:** the woff2 files carry the copyright notice and the license URL in their name table. The full
  license text ships as `static/third-party-notices.txt`, served at `/third-party-notices.txt`.
- **Not sold alone, renamed if modified, modified copies stay under OFL:** the site neither sells nor modifies
  the font.

## Cost to readers

The upright serif is one variable file per subset: Latin 52 KB and Vietnamese 11 KB, both preloaded. Italics
(Latin 54 KB, Vietnamese 11 KB) load only on pages that use them. Noto Serif Bold was 21 KB, so a page now loads
about 43 KB more before italics.

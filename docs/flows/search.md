# Flow: search

- **Area:** `/search/` and `/en/search/`
- **Origin:** existing code
- **Status:** baseline approved by the author on 19 Dec 2026

## Actors

- **Reader:** types a word in the search box, on the Vietnamese or the English page.
- **Pagefind:** the search index built from the post pages (one index per language that has posts).

## Steps

1. The reader opens the search page in one language.
2. The page loads the index of its own language and the indexes of the other languages.
3. The reader types; results update as they type, and the address keeps the query.
4. The reader opens a result.

## Rules

| Id | Rule | Source | Basis |
|---|---|---|---|
| S1 | Only the text of a post is searched, not menus, lists or other pages. | Product docs | `docs/maintaining.md`, Search: "Only post bodies are indexed" |
| S2 | A post in the page's language is listed as itself. | Product docs | `docs/maintaining.md`, Search: "searches the page language first" |
| S3 | A post that exists only in the other language is also listed, marked with its language. | Product docs | `docs/maintaining.md`, Search: "also shows posts that exist only in the other language" |
| S4 | A post that exists in both languages is listed once, in the page's language. | Product docs | Follows from S2 and S3: the other language shows only when the post has no version in this one |
| S5 | Each post appears at most once in the results. | Domain rule | A result list names each item once; a repeated item also stops the page from updating (bug of 19 Dec 2026) |

## Outcomes

- The reader sees each matching post once, in their language when it exists, otherwise marked with its language.
- No match: the page says that nothing was found for the query.

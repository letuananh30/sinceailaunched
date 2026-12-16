/**
 * Pagefind matches Vietnamese loosely: it ignores diacritics and matches the start of words, so
 * "gia su" also finds "giảm", "giải" and "sửa". A result is kept only when the query really is in it:
 *  - A letter typed without a mark matches every marked form of it ("a" finds "á", "ầ"; "ư" finds "ứ"),
 *    a letter typed with its tone matches only itself, so "giá" does not find "gia".
 *  - Each word must be a whole word, except the last one while it is still being typed.
 *  - A Vietnamese word is often two syllables, so when some results hold the words side by side,
 *    in the order typed, only those are kept.
 */

const VARIANTS: Record<string, string> = {
    a: "aàáảãạăằắẳẵặâầấẩẫậ",
    ă: "ăằắẳẵặ",
    â: "âầấẩẫậ",
    e: "eèéẻẽẹêềếểễệ",
    ê: "êềếểễệ",
    i: "iìíỉĩị",
    o: "oòóỏõọôồốổỗộơờớởỡợ",
    ô: "ôồốổỗộ",
    ơ: "ơờớởỡợ",
    u: "uùúủũụưừứửữự",
    ư: "ưừứửữự",
    y: "yỳýỷỹỵ",
    d: "dđ",
};

const LETTER = "[\\p{L}\\p{N}]";
const GAP = "[^\\p{L}\\p{N}]+";
const WORD_START = `(?<!${LETTER})`;

const normalize = (text: string) => text.normalize("NFC").toLowerCase();

const letterPattern = (char: string) =>
    VARIANTS[char] ? `[${VARIANTS[char]}]` : char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const keepMatches = <T extends { content: string }>(results: T[], query: string): T[] => {
    const words = normalize(query)
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean);
    if (words.length === 0) return results;

    const typing = !/\s$/u.test(query);
    const wordPattern = (word: string, index: number) => {
        const body = [...word].map(letterPattern).join("");
        return typing && index === words.length - 1 ? body : `${body}(?!${LETTER})`;
    };
    const each = words.map((word, index) => new RegExp(WORD_START + wordPattern(word, index), "u"));
    const phrase = new RegExp(WORD_START + words.map((word, index) => wordPattern(word, index)).join(GAP), "u");

    const texts = results.map((result) => normalize(result.content));
    const withEveryWord = results.filter((_, index) => each.every((re) => re.test(texts[index])));
    const sideBySide = results.filter((_, index) => phrase.test(texts[index]));
    return words.length > 1 && sideBySide.length > 0 ? sideBySide : withEveryWord;
};

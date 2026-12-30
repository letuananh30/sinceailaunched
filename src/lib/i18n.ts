export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

export const siteUrl = "https://sinceailaunched.com";

export const isLocale = (value: string | undefined): value is Locale =>
    value !== undefined && (locales as readonly string[]).includes(value);

/** Vietnamese lives at the root, every other locale under its own prefix. */
export const localePrefix = (lang: Locale) => (lang === defaultLocale ? "" : `/${lang}`);

export const localize = (lang: Locale, path: string) => `${localePrefix(lang)}${path}`;

export const localeFromPath = (pathname: string): Locale => {
    const first = pathname.split("/")[1];
    return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
};

export const localeName: Record<Locale, string> = { vi: "Tiếng Việt", en: "English" };
/** Language names as the reader of each page language says them: localeNameIn[page][content] */
export const localeNameIn: Record<Locale, Record<Locale, string>> = {
    vi: { vi: "tiếng Việt", en: "tiếng Anh" },
    en: { vi: "Vietnamese", en: "English" },
};
/** Marks a post listed on a page of the other language, so it does not read as a topic: writtenIn[page][content] */
export const writtenIn: Record<Locale, Record<Locale, string>> = {
    vi: { vi: "Bài tiếng Việt", en: "Bài tiếng Anh" },
    en: { vi: "In Vietnamese", en: "In English" },
};

/** Both languages of a text sit together, so one cannot be changed or added without seeing the other. */
const messages = {
    tagline: {
        vi: "Điều gì đã thay đổi kể từ khi AI ra đời, và nó có ý nghĩa gì.",
        en: "What changed since AI launched, and what it means.",
    },
    daysSince: { vi: "ngày kể từ khi thuật ngữ AI ra đời (31/8/1955)", en: "days since the term AI was coined (Aug 31, 1955)" },
    featured: { vi: "Chọn lọc", en: "Editor's picks" },
    latest: { vi: "Bài mới", en: "Latest" },
    all: { vi: "Tất cả", en: "All" },
    postsCount: { vi: "{n} bài", en: "{n} posts" },
    emptyFilter: { vi: "Chưa có bài nào trong mục này.", en: "No posts in this section yet." },
    noPostsYet: { vi: "Chưa có bài viết nào.", en: "No posts yet." },
    clearFilter: { vi: "Bỏ lọc", en: "Clear filter" },
    topics: { vi: "Chủ đề", en: "Topics" },
    seeAll: { vi: "Xem tất cả", en: "See all" },
    showMore: { vi: "Xem thêm {n} bài", en: "Show {n} more" },
    feed: { vi: "My Feed", en: "My Feed" },
    feedTitle: { vi: "Hoạt động của tôi", en: "My activity" },
    feedIntro: {
        vi: "Món ăn, góc quán, cây cỏ và bầu trời tôi chụp lại.",
        en: "Food, cafés, plants and skies I took photos of.",
    },
    home: { vi: "Trang chủ", en: "Home" },
    menu: { vi: "Menu", en: "Menu" },
    closeMenu: { vi: "Đóng menu", en: "Close menu" },
    skipToContent: { vi: "Bỏ qua tới nội dung", en: "Skip to content" },
    filter: { vi: "Lọc theo chủ đề", en: "Filter by topic" },
    breadcrumb: { vi: "Vị trí trang", en: "Breadcrumb" },
    tags: { vi: "Thẻ", en: "Tags" },
    readNext: { vi: "Đọc tiếp", en: "Read next" },
    takeaways: { vi: "Những điểm chính", en: "Key points" },
    sources: { vi: "Nguồn tham khảo", en: "Sources" },
    prompt: { vi: "Câu lệnh mẫu", en: "Prompt" },
    copy: { vi: "Sao chép", en: "Copy" },
    copied: { vi: "Đã chép", en: "Copied" },
    copyFailed: { vi: "Chưa chép được, hãy bôi đen để chép", en: "Could not copy; select the text instead" },
    author: { vi: "Tác giả", en: "By" },
    published: { vi: "Đăng", en: "Published" },
    updated: { vi: "Cập nhật", en: "Updated" },
    minutesRead: { vi: "{n} phút đọc", en: "{n} min read" },
    downloadMarkdown: { vi: "Tải bản Markdown", en: "Download as Markdown" },
    originalAt: { vi: "Bản gốc", en: "Original" },
    toc: { vi: "Mục lục", en: "Contents" },
    ad: { vi: "Quảng cáo", en: "Advertisement" },
    newsletterTitle: { vi: "Bản tin", en: "Newsletter" },
    newsletterBody: { vi: "Bài phân tích hằng tuần, gửi qua email.", en: "A weekly analysis, by email." },
    noTranslation: { vi: "Bài này chưa có bản {lang}", en: "No {lang} version of this post yet" },
    darkMode: { vi: "Chế độ tối", en: "Dark mode" },
    lightMode: { vi: "Chế độ sáng", en: "Light mode" },
    pageNoTranslation: { vi: "trang này chưa có bản {lang}", en: "this page has no {lang} version yet" },
    tagTitle: { vi: "Thẻ: {tag}", en: "Tag: {tag}" },
    categoryPosts: { vi: "Bài trong {name}", en: "Posts in {name}" },
    notFound: { vi: "Không tìm thấy trang", en: "Page not found" },
    backHome: { vi: "Về trang chủ", en: "Back to home" },
    search: { vi: "Tìm kiếm", en: "Search" },
    searchPlaceholder: { vi: "Tìm bài viết…", en: "Search posts…" },
    searchHint: { vi: "Gõ từ khóa, có dấu hoặc không dấu.", en: "Type a keyword." },
    searchNoResults: { vi: "Không tìm thấy bài nào cho “{q}”.", en: "No posts found for “{q}”." },
    searchUnavailable: {
        vi: "Chưa tải được phần tìm kiếm. Hãy kiểm tra kết nối rồi tải lại trang.",
        en: "Search could not load. Check your connection and reload the page.",
    },
    langHint: { vi: "Trang này có bản Tiếng Việt", en: "This page is available in English" },
    langHintOpen: { vi: "Đọc bản Tiếng Việt", en: "Read in English" },
    dismiss: { vi: "Đóng", en: "Dismiss" },
    newsletterEmail: { vi: "Email của bạn", en: "Your email" },
    newsletterSubmit: { vi: "Đăng ký", en: "Subscribe" },
    newsletterNote: {
        vi: "Bạn sẽ nhận email xác nhận từ Buttondown.",
        en: "You will get a confirmation email from Buttondown.",
    },
    licenseNote: {
        vi: "Nội dung theo giấy phép {license}: được chia sẻ nguyên văn, phải ghi nguồn, không được chỉnh sửa.",
        en: "Content licensed under {license}: share it unchanged, credit the source, no modifications.",
    },
} satisfies Record<string, Record<Locale, string>>;

export type MessageKey = keyof typeof messages;

export const t = (lang: Locale, key: MessageKey, params: Record<string, string | number> = {}) =>
    messages[key][lang].replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));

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

/** Short label used by the language switch. */
export const localeBadge: Record<Locale, string> = { vi: "VI", en: "EN" };
export const localeName: Record<Locale, string> = { vi: "Tiếng Việt", en: "English" };
/** Language names as the reader of each page language says them: localeNameIn[page][content] */
export const localeNameIn: Record<Locale, Record<Locale, string>> = {
    vi: { vi: "Tiếng Việt", en: "Tiếng Anh" },
    en: { vi: "Vietnamese", en: "English" },
};

const messages = {
    vi: {
        tagline: "Điều gì đã thay đổi kể từ khi AI ra đời, và nó có ý nghĩa gì.",
        daysSince: "ngày kể từ khi ChatGPT ra mắt (30/11/2022)",
        featured: "Chọn lọc",
        latest: "Bài mới",
        all: "Tất cả",
        postsCount: "{n} bài",
        emptyFilter: "Chưa có bài nào trong mục này.",
        clearFilter: "Bỏ lọc",
        topics: "Chủ đề",
        seeAll: "Xem tất cả",
        showMore: "Xem thêm {n} bài",
        home: "Trang chủ",
        menu: "Menu",
        closeMenu: "Đóng menu",
        filter: "Lọc theo chủ đề",
        language: "Ngôn ngữ",
        breadcrumb: "Vị trí trang",
        tags: "Thẻ",
        related: "Bài liên quan",
        readNext: "Đọc tiếp",
        takeaways: "Ý nghĩa với bạn",
        sources: "Nguồn tham khảo",
        author: "Tác giả",
        published: "Đăng",
        updated: "Cập nhật",
        minutesRead: "{n} phút đọc",
        toc: "Mục lục",
        ad: "Quảng cáo",
        newsletterTitle: "Bản tin",
        newsletterBody: "Bài phân tích hằng tuần, gửi qua email.",
        noTranslation: "Bài này chưa có bản {lang}",
        toggleTheme: "Đổi giao diện sáng/tối",
        tagTitle: "Thẻ: {tag}",
        categoryPosts: "Bài trong {name}",
        notFound: "Không tìm thấy trang",
        backHome: "Về trang chủ",
        search: "Tìm kiếm",
        searchPlaceholder: "Tìm bài viết…",
        searchHint: "Gõ từ khóa, có dấu hoặc không dấu.",
        searchNoResults: "Không tìm thấy bài nào cho “{q}”.",
        searchUnavailable: "Chưa tải được phần tìm kiếm. Hãy kiểm tra kết nối rồi tải lại trang.",
        langHint: "Trang này có bản Tiếng Việt",
        langHintOpen: "Đọc bản Tiếng Việt",
        dismiss: "Đóng",
        newsletterEmail: "Email của bạn",
        newsletterSubmit: "Đăng ký",
        newsletterNote: "Bạn sẽ nhận email xác nhận từ Buttondown.",
        licenseNote: "Nội dung theo giấy phép {license}: được chia sẻ nguyên văn, phải ghi nguồn, không được chỉnh sửa.",
    },
    en: {
        tagline: "What changed since AI launched, and what it means.",
        daysSince: "days since ChatGPT launched (Nov 30, 2022)",
        featured: "Editor's picks",
        latest: "Latest",
        all: "All",
        postsCount: "{n} posts",
        emptyFilter: "No posts in this section yet.",
        clearFilter: "Clear filter",
        topics: "Topics",
        seeAll: "See all",
        showMore: "Show {n} more",
        home: "Home",
        menu: "Menu",
        closeMenu: "Close menu",
        filter: "Filter by topic",
        language: "Language",
        breadcrumb: "Breadcrumb",
        tags: "Tags",
        related: "Related posts",
        readNext: "Read next",
        takeaways: "What it means for you",
        sources: "Sources",
        author: "By",
        published: "Published",
        updated: "Updated",
        minutesRead: "{n} min read",
        toc: "Contents",
        ad: "Advertisement",
        newsletterTitle: "Newsletter",
        newsletterBody: "A weekly analysis, by email.",
        noTranslation: "No {lang} version of this post yet",
        toggleTheme: "Toggle light/dark theme",
        tagTitle: "Tag: {tag}",
        categoryPosts: "Posts in {name}",
        notFound: "Page not found",
        backHome: "Back to home",
        search: "Search",
        searchPlaceholder: "Search posts…",
        searchHint: "Type a keyword.",
        searchNoResults: "No posts found for “{q}”.",
        searchUnavailable: "Search could not load. Check your connection and reload the page.",
        langHint: "This page is available in English",
        langHintOpen: "Read in English",
        dismiss: "Dismiss",
        newsletterEmail: "Your email",
        newsletterSubmit: "Subscribe",
        newsletterNote: "You will get a confirmation email from Buttondown.",
        licenseNote: "Content licensed under {license}: share it unchanged, credit the source, no modifications.",
    },
} satisfies Record<Locale, Record<string, string>>;

export type MessageKey = keyof (typeof messages)["vi"];

export const t = (lang: Locale, key: MessageKey, params: Record<string, string | number> = {}) =>
    messages[lang][key].replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));

// Writes static/admin/config.yml for Sveltia CMS.
// Category and tag choices are generated from src/content/*.yml, so the CMS offers exactly
// what the build accepts. Runs before `dev` and `build`; edit this script, not the output.
import { readFileSync, writeFileSync } from "node:fs";
import { parse, stringify } from "yaml";

/** GitHub repository the CMS commits to ("owner/name"). Local repository mode works without it. */
const REPO = process.env.CMS_REPO ?? "letuananh30/sinceailaunched";

/**
 * "Sign In with GitHub" needs an OAuth helper. Without base_url Sveltia CMS sends it to Netlify's,
 * which only knows sites hosted on Netlify, so on GitHub Pages the button can never work.
 * Until a helper is deployed (Sveltia CMS Authenticator on Cloudflare Workers, see docs/maintaining.md),
 * only access-token sign-in is offered. Put the helper's URL here (or in CMS_AUTH_URL) to turn it on.
 */
const AUTH_URL = process.env.CMS_AUTH_URL ?? "";
const auth = AUTH_URL ? { base_url: AUTH_URL } : { auth_methods: ["token"] };

const categories = parse(readFileSync("src/content/categories.yml", "utf8"));
const tags = parse(readFileSync("src/content/tags.yml", "utf8"));

const categoryOptions = [];
const walk = (nodes, trail) => {
    for (const node of nodes) {
        const path = [...trail, node.label.vi];
        categoryOptions.push({ label: path.join(" › "), value: node.id });
        if (node.children) walk(node.children, path);
    }
};
walk(categories, []);

const shared = { i18n: "duplicate" };
const SLUG_PATTERN = ["^[a-z0-9]+(-[a-z0-9]+)*$", "Chữ thường không dấu, số, nối bằng dấu gạch ngang"];

/** Same limit as src/lib/server/content.ts: the form simply has no "children" below this level. */
const MAX_CATEGORY_DEPTH = 3;

const labelField = {
    label: "Tên hiển thị",
    name: "label",
    widget: "object",
    fields: [
        { label: "Tiếng Việt", name: "vi", widget: "string" },
        { label: "Tiếng Anh", name: "en", widget: "string" },
    ],
};

/** One level of the category tree; each level nests the next, so the form mirrors categories.yml. */
const categoryFields = (depth) => [
    {
        label: "Mã",
        name: "id",
        widget: "string",
        pattern: SLUG_PATTERN,
        hint: "Bài viết trỏ tới danh mục bằng mã này. Không đổi hay xóa khi còn bài dùng nó: site sẽ không build được.",
    },
    {
        label: "Đường dẫn URL",
        name: "slug",
        widget: "string",
        pattern: SLUG_PATTERN,
        hint: "Một đoạn của URL, giữ tiếng Anh cho cả hai ngôn ngữ. Không đổi sau khi đăng.",
    },
    labelField,
    ...(depth < MAX_CATEGORY_DEPTH
        ? [
              {
                  label: depth === 1 ? "Danh mục con" : "Danh mục cấp 3",
                  label_singular: "danh mục",
                  name: "children",
                  widget: "list",
                  required: false,
                  collapsed: true,
                  summary: "{{label.vi}}",
                  fields: categoryFields(depth + 1),
              },
          ]
        : []),
];

/** Categories and tags live in two YAML files whose top level is a list, hence `root: true`. */
const taxonomy = {
    name: "taxonomy",
    label: "Danh mục và thẻ",
    description:
        "Sau khi lưu, site build lại trong vài phút; tải lại trang CMS để thấy danh mục và thẻ mới trong ô chọn của bài viết.",
    files: [
        {
            name: "categories",
            label: "Danh mục",
            file: "src/content/categories.yml",
            fields: [
                {
                    label: "Danh mục",
                    label_singular: "danh mục",
                    name: "categories",
                    widget: "list",
                    root: true,
                    collapsed: true,
                    summary: "{{label.vi}}",
                    hint: `Tối đa ${MAX_CATEGORY_DEPTH} cấp. Thứ tự ở đây là thứ tự trên menu.`,
                    fields: categoryFields(1),
                },
            ],
        },
        {
            name: "tags",
            label: "Thẻ",
            file: "src/content/tags.yml",
            fields: [
                {
                    label: "Thẻ",
                    label_singular: "thẻ",
                    name: "tags",
                    widget: "list",
                    root: true,
                    collapsed: true,
                    summary: "{{label.vi}}",
                    fields: [
                        {
                            label: "Mã",
                            name: "id",
                            widget: "string",
                            pattern: SLUG_PATTERN,
                            hint: "Cũng là đường dẫn URL của thẻ. Không trùng mã một danh mục; không đổi hay xóa khi còn bài dùng nó.",
                        },
                        labelField,
                    ],
                },
            ],
        },
    ],
};

const config = {
    backend: { name: "github", repo: REPO, branch: "main", ...auth },
    media_folder: "static/images/uploads",
    public_folder: "/images/uploads",
    i18n: {
        structure: "multiple_files",
        locales: ["vi", "en"],
        default_locale: "vi",
        initial_locales: "all",
    },
    collections: [
        {
            name: "posts",
            label: "Bài viết",
            label_singular: "Bài viết",
            folder: "src/content/posts",
            path: "{{slug}}/index",
            slug: "{{fields.key}}",
            extension: "md",
            format: "frontmatter",
            create: true,
            i18n: true,
            summary: "{{fields.title}} ({{fields.date}})",
            sortable_fields: ["date", "title"],
            fields: [
                {
                    label: "Mã bài",
                    name: "key",
                    widget: "string",
                    pattern: SLUG_PATTERN,
                    hint: "Tên thư mục của bài, ví dụ ai-va-viec-lam. Không đổi sau khi đăng.",
                    ...shared,
                },
                {
                    label: "Tiêu đề",
                    name: "title",
                    widget: "string",
                    required: false,
                    i18n: true,
                    hint: "Để trống nếu bài chưa có bản ngôn ngữ này; bài vẫn hiện ở ngôn ngữ kia, kèm nhãn.",
                },
                {
                    label: "Đường dẫn URL",
                    name: "slug",
                    widget: "string",
                    required: false,
                    i18n: true,
                    pattern: SLUG_PATTERN,
                    hint: "Phần cuối của URL, ví dụ viec-lam-cho-nguoi-moi. Không đổi sau khi đăng.",
                },
                {
                    label: "Tóm tắt",
                    name: "summary",
                    widget: "text",
                    required: false,
                    i18n: true,
                    pattern: ["^[\\s\\S]{40,200}$", "Từ 40 đến 200 ký tự"],
                    hint: "Hiện dưới tiêu đề, trên thẻ bài và làm mô tả cho Google.",
                },
                {
                    label: "Ý nghĩa với bạn đọc",
                    label_singular: "Ý",
                    name: "takeaways",
                    widget: "list",
                    required: false,
                    max: 3,
                    i18n: true,
                    hint: "Tối đa 3 câu, hiện ở đầu bài. Nói người đọc nên làm gì hoặc hiểu gì; không lặp lại tóm tắt.",
                    field: { label: "Câu", name: "text", widget: "string", i18n: true },
                },
                {
                    label: "Category",
                    name: "category",
                    widget: "select",
                    options: categoryOptions,
                    dropdown_threshold: 1,
                    ...shared,
                },
                {
                    label: "Tags",
                    name: "tags",
                    widget: "select",
                    multiple: true,
                    required: false,
                    options: tags.map((tag) => ({ label: tag.label.vi, value: tag.id })),
                    dropdown_threshold: 1,
                    ...shared,
                },
                { label: "Ngày đăng", name: "date", widget: "datetime", type: "date", default: "{{now}}", ...shared },
                {
                    label: "Ngày cập nhật",
                    name: "updated",
                    widget: "datetime",
                    type: "date",
                    required: false,
                    ...shared,
                },
                {
                    label: "Chọn lọc",
                    name: "featured",
                    widget: "boolean",
                    default: false,
                    required: false,
                    hint: "Hiện trong khối Chọn lọc trên trang chủ.",
                    ...shared,
                },
                {
                    label: "Thứ tự chọn lọc",
                    name: "featuredOrder",
                    widget: "number",
                    value_type: "int",
                    required: false,
                    ...shared,
                },
                {
                    label: "Bản nháp",
                    name: "draft",
                    widget: "boolean",
                    default: false,
                    required: false,
                    hint: "Bản nháp không được đăng lên site.",
                    ...shared,
                },
                {
                    label: "Tác giả",
                    name: "author",
                    widget: "string",
                    required: false,
                    hint: "Hiện cạnh ngày đăng. Để trống thì không hiện.",
                    ...shared,
                },
                {
                    label: "Nguồn tham khảo",
                    label_singular: "Nguồn",
                    name: "sources",
                    widget: "list",
                    required: false,
                    hint: "Nguồn gốc của các dữ kiện trong bài, hiện ở cuối bài. Chỉ thêm trang bạn đã mở và đọc.",
                    ...shared,
                    fields: [
                        { label: "Tên trang", name: "title", widget: "string", ...shared },
                        { label: "Nơi đăng", name: "publisher", widget: "string", ...shared },
                        {
                            label: "Đường dẫn",
                            name: "url",
                            widget: "string",
                            pattern: ["^https://\\S+$", "Bắt đầu bằng https://"],
                            ...shared,
                        },
                    ],
                },
                { label: "Nội dung", name: "body", widget: "markdown", required: false, i18n: true },
            ],
        },
        taxonomy,
    ],
};

const header = "# Generated by scripts/cms-config.mjs from src/content/*.yml. Do not edit by hand.\n";
writeFileSync("static/admin/config.yml", header + stringify(config, { lineWidth: 0, aliasDuplicateObjects: false }));
console.log(`cms-config: ${categoryOptions.length} categories, ${tags.length} tags`);

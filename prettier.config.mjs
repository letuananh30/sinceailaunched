/** @type {import("prettier").Config} */
export default {
    plugins: ["prettier-plugin-svelte", "prettier-plugin-tailwindcss"],
    printWidth: 120,
    tabWidth: 4,
    overrides: [{ files: "*.svelte", options: { parser: "svelte" } }],
};

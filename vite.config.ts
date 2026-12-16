import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

import { pagefindDev } from "./vite-plugin-pagefind-dev.ts";

export default defineConfig({
    plugins: [sveltekit(), tailwindcss(), pagefindDev()],
});

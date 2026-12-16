import * as pagefind from "pagefind";
import type { Plugin, ViteDevServer } from "vite";

/**
 * Serves /pagefind/ during `vite dev`, so search works without a full build.
 * The index is made from the dev server's own HTML for every post listed in /sitemap.xml
 * (the same markup the production build indexes), on first request and again after content changes.
 */
export function pagefindDev(): Plugin {
    let files: Map<string, Uint8Array> | null = null;
    let building: Promise<Map<string, Uint8Array>> | null = null;

    const build = async (origin: string) => {
        const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
        const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
            .map((m) => new URL(m[1]).pathname)
            .filter((path) => /\/posts\/[^/]+\/$/.test(path));

        const { index, errors } = await pagefind.createIndex({});
        if (!index) throw new Error(errors.join("; "));
        for (const url of urls) {
            const content = await (await fetch(`${origin}${url}`)).text();
            await index.addHTMLFile({ url, content });
        }
        const output = await index.getFiles();
        await index.deleteIndex();
        return new Map(output.files.map((f) => [`/pagefind/${f.path.replace(/\\/g, "/")}`, f.content]));
    };

    const contentType = (path: string) =>
        path.endsWith(".js")
            ? "text/javascript"
            : path.endsWith(".css")
              ? "text/css"
              : path.endsWith(".json")
                ? "application/json"
                : path.endsWith(".wasm")
                  ? "application/wasm"
                  : "application/octet-stream";

    return {
        name: "pagefind-dev",
        apply: "serve",
        configureServer(server: ViteDevServer) {
            server.watcher.on("all", (_event, file) => {
                if (/[\\/]src[\\/](content|lib|routes)[\\/]/.test(file)) files = null;
            });
            server.middlewares.use(async (req, res, next) => {
                const path = req.url?.split("?")[0] ?? "";
                if (!path.startsWith("/pagefind/")) return next();
                try {
                    if (!files) {
                        building ??= build(`http://${req.headers.host}`).finally(() => (building = null));
                        files = await building;
                        server.config.logger.info(`pagefind-dev: indexed ${files.size} files`, { timestamp: true });
                    }
                    const body = files.get(path);
                    if (!body) {
                        res.statusCode = 404;
                        return res.end();
                    }
                    res.setHeader("Content-Type", contentType(path));
                    res.end(Buffer.from(body));
                } catch (err) {
                    server.config.logger.error(`pagefind-dev: ${(err as Error).message}`);
                    res.statusCode = 500;
                    res.end();
                }
            });
        },
    };
}

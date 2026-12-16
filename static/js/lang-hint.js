// Suggests the other language version of the current page when the browser prefers it.
// Never redirects: the reader chooses, and search engines always see the page they asked for.
// Plain script so it also runs on article pages, which ship no client-side app JS.
(function () {
    var STORAGE_KEY = "sal-lang-hint-dismissed";

    function run() {
        var box = document.getElementById("lang-hint");
        if (!box) return;
        try {
            if (localStorage.getItem(STORAGE_KEY)) return;
        } catch (e) {}

        var pageLang = document.documentElement.lang;
        var preferred = (navigator.languages || [navigator.language || ""]).map(function (l) {
            return String(l).toLowerCase().split("-")[0];
        });
        var target = preferred.filter(function (l) {
            return l === "vi" || l === "en";
        })[0];
        if (!target || target === pageLang) return;

        var link = document.querySelector('link[rel="alternate"][hreflang="' + target + '"]');
        if (!link) {
            box.hidden = true;
            return;
        }

        var texts = JSON.parse(box.getAttribute("data-texts") || "{}")[target];
        if (!texts) return;

        var url = new URL(link.getAttribute("href"));
        var wrap = document.createElement("div");
        wrap.className = "container flex items-center gap-3 py-2 text-sm";
        wrap.setAttribute("lang", target);

        var text = document.createElement("span");
        text.textContent = texts.text;
        var open = document.createElement("a");
        open.className = "link-mark font-medium whitespace-nowrap";
        open.href = url.pathname;
        open.hreflang = target;
        // Full load so <html lang> and the whole layout switch language
        open.setAttribute("data-sveltekit-reload", "");
        open.textContent = texts.open;
        var close = document.createElement("button");
        close.type = "button";
        close.className = "btn btn-ghost btn-sm ms-auto";
        close.textContent = texts.dismiss;
        close.addEventListener("click", function () {
            box.hidden = true;
            try {
                localStorage.setItem(STORAGE_KEY, "1");
            } catch (e) {}
        });

        wrap.appendChild(text);
        wrap.appendChild(open);
        wrap.appendChild(close);
        box.replaceChildren(wrap);
        box.hidden = false;
    }

    // Re-run after client-side navigation, so the link always points at the current page's translation.
    window.salLangHint = run;

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
})();

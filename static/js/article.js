// What reading needs on top of an article's static HTML (article pages ship no app JS):
// a Copy button on each prompt, the section being read marked in the table of contents, and the closed
// sources list opened when a citation points into it.
(function () {
    function addCopyButtons() {
        var body = document.querySelector(".article-body");
        if (!body) return;
        var texts = JSON.parse(body.getAttribute("data-copy-texts") || "{}");

        body.querySelectorAll("figure > pre > code.language-prompt").forEach(function (code) {
            var caption = code.parentElement.parentElement.querySelector("figcaption");
            if (!caption || !navigator.clipboard) return;

            var button = document.createElement("button");
            button.type = "button";
            button.className = "btn btn-neutral btn-sm normal-case tracking-normal";
            var icon = document.createElement("span");
            icon.className = "iconify lucide--copy size-4";
            icon.setAttribute("aria-hidden", "true");
            var label = document.createElement("span");
            label.textContent = texts.copy;
            button.append(icon, label);
            // Announces the result to screen readers; the label change shows it to everyone else
            var status = document.createElement("span");
            status.className = "sr-only";
            status.setAttribute("role", "status");

            var timer;
            function show(text, ok) {
                label.textContent = text;
                status.textContent = text;
                icon.className = "iconify size-4 " + (ok ? "lucide--check" : "lucide--copy");
                clearTimeout(timer);
                timer = setTimeout(function () {
                    label.textContent = texts.copy;
                    icon.className = "iconify lucide--copy size-4";
                }, 2000);
            }

            button.addEventListener("click", function () {
                navigator.clipboard.writeText(code.textContent.trim()).then(
                    function () {
                        show(texts.copied, true);
                    },
                    function () {
                        // Clipboard refused: select the text so one Ctrl+C or a long press still copies it
                        var range = document.createRange();
                        range.selectNodeContents(code);
                        var selection = window.getSelection();
                        selection.removeAllRanges();
                        selection.addRange(range);
                        show(texts.copyFailed, false);
                    },
                );
            });
            caption.append(button, status);
        });
    }

    function markCurrentSection() {
        var links = Array.prototype.slice.call(document.querySelectorAll("[data-toc] a[href^='#']"));
        var targets = links
            .map(function (link) {
                return document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1)));
            })
            .filter(Boolean);
        if (!targets.length) return;
        // A heading counts as current once it passes just below the sticky header
        var line = 120;
        var pending = false;

        function update() {
            pending = false;
            var current = null;
            targets.forEach(function (target) {
                if (target.getBoundingClientRect().top <= line) current = target;
            });
            links.forEach(function (link) {
                if (current && link.getAttribute("href") === "#" + current.id)
                    link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });
        }

        window.addEventListener(
            "scroll",
            function () {
                if (pending) return;
                pending = true;
                requestAnimationFrame(update);
            },
            { passive: true },
        );
        update();
    }

    // The sources list starts closed; a [n] marker, or a link that arrives with #source-n, opens it first
    // so the browser can scroll to the source and highlight it
    function openSourcesForCitations() {
        var sources = document.querySelector("details[data-sources]");
        if (!sources) return;
        var citation = /^#source-\d+$/;

        document.addEventListener("click", function (event) {
            var link = event.target.closest && event.target.closest("a[href^='#source-']");
            if (link && citation.test(link.getAttribute("href"))) sources.open = true;
        });
        window.addEventListener("hashchange", function () {
            if (citation.test(location.hash)) sources.open = true;
        });
        if (citation.test(location.hash)) {
            sources.open = true;
            var target = document.getElementById(location.hash.slice(1));
            if (target) target.scrollIntoView();
        }
    }

    function run() {
        addCopyButtons();
        markCurrentSection();
        openSourcesForCitations();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
})();

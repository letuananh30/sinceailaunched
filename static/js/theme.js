// Runs before paint so the stored theme applies without a flash.
// Click handling is delegated so it also works on pages rendered without client-side JS.
(function () {
    var key = "sal-theme";
    var root = document.documentElement;
    try {
        var stored = localStorage.getItem(key);
        if (stored === "light" || stored === "dark") root.setAttribute("data-theme", stored);
    } catch (e) {}

    function current() {
        var explicit = root.getAttribute("data-theme");
        if (explicit) return explicit;
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    document.addEventListener("click", function (event) {
        var button = event.target.closest && event.target.closest("[data-theme-toggle]");
        if (!button) return;
        var next = current() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
            localStorage.setItem(key, next);
        } catch (e) {}
    });
})();

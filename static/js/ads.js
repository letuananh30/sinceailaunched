// Fills every AdSense unit on the page. A file instead of an inline snippet, so the
// Content-Security-Policy can forbid inline scripts.
(function () {
    function fill() {
        var units = document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])");
        for (var i = 0; i < units.length; i++) {
            try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (e) {}
        }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
    else fill();
})();

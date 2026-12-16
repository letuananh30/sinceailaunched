/**
 * Serialises structured data for a <script type="application/ld+json"> block.
 * Escaping "<" (and the two JS line separators) means a title containing "</script>"
 * cannot close the tag early and inject markup into the page.
 */
export const jsonLdScript = (data: unknown) =>
    `<script type="application/ld+json">${JSON.stringify(data)
        .replace(/</g, "\\u003c")
        .replace(/\u2028/g, "\\u2028")
        .replace(/\u2029/g, "\\u2029")}</` + "script>";

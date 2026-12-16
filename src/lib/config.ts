/**
 * Third-party services. Each one stays off until its value is filled in,
 * so the site never shows a form or an ad slot that cannot work.
 */
export const config = {
    adsense: {
        /** Publisher id from AdSense, e.g. "ca-pub-1234567890123456". Also used to write /ads.txt. */
        client: "" as string,
        /** Ad unit ids created in AdSense for each placement. */
        slots: {
            inArticle: "",
            sidebar: "",
        },
    },
    newsletter: {
        /** Buttondown username; the signup form posts to Buttondown's embed endpoint. */
        buttondownUsername: "" as string,
    },
};

export const adsEnabled = () => config.adsense.client !== "";
export const newsletterEnabled = () => config.newsletter.buttondownUsername !== "";

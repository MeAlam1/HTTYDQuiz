const env = import.meta.env;

const clean = (v) => (typeof v === "string" ? v.trim() : "");

export const SITE = {
    name: "HTTYD Quiz",
    url: (clean(env.VITE_SITE_URL) || "http://localhost:5173").replace(/\/+$/, ""),
    author: "MeAlam",
    repo: "https://github.com/MeAlam1/HTTYDQuiz",
    issues: "https://github.com/MeAlam1/HTTYDQuiz/issues",
    contactEmail: clean(env.VITE_CONTACT_EMAIL),
    locale: "en_US",
    themeColor: "#0d1424",
    lastUpdated: "2026-12-10",
    lastUpdatedLabel: "December 10, 2026",
};

const adClient = clean(env.VITE_ADSENSE_CLIENT);
const validClient = /^ca-pub-\d{10,20}$/.test(adClient);

export const ADS = {
    enabled: clean(env.VITE_ADSENSE_ENABLED) === "true" && validClient,
    client: validClient ? adClient : "",
    publisherId: validClient ? adClient.replace(/^ca-/, "") : "",
    slots: {
        inContent: clean(env.VITE_ADSENSE_SLOT_IN_CONTENT),
        belowQuiz: clean(env.VITE_ADSENSE_SLOT_BELOW_QUIZ),
    },
};

export const ANALYTICS = {
    gaId: /^G-[A-Z0-9]+$/.test(clean(env.VITE_GA_ID)) ? clean(env.VITE_GA_ID) : "",
};

export const NEEDS_CONSENT = ADS.enabled || Boolean(ANALYTICS.gaId);

export const absoluteUrl = (path = "/") => `${SITE.url}${path}`;

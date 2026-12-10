import {PROFILES, profilePath} from "./content/dragonProfiles.js";

const PROFILE_ROUTES = PROFILES.map((p) => ({
    path: profilePath(p),
    page: "DragonProfile",
    title: `${p.name} | HTTYD ${p.class} Class Dragon Profile`,
    description: `The ${p.name} from How to Train Your Dragon: ${p.bestKnown}. Abilities, first appearance, class and quiz tips.`.slice(0, 160),
    type: "article",
    parent: {path: "/dragons/", name: "Dragon List"},
    priority: 0.6,
    changefreq: "monthly",
}));

export const ROUTES = [
    {
        path: "/",
        page: "Home",
        title: "HTTYD Quiz: How to Train Your Dragon Quiz | Name Every Dragon",
        description:
            "Free HTTYD quiz: how many How to Train Your Dragon dragons can you name? Race the clock to name every dragon from the movies, shows and games. No sign up.",
        type: "website",
        priority: 1.0,
        changefreq: "weekly",
    },
    {
        path: "/how-to-play/",
        page: "HowToPlay",
        title: "How to Play the HTTYD Dragon Quiz: Rules, Modes & FAQ",
        description:
            "How the How to Train Your Dragon quiz works: rules, game modes, timer, filters, tips for naming every dragon and answers to common questions.",
        type: "article",
        priority: 0.8,
        changefreq: "monthly",
    },
    {
        path: "/dragon-classes/",
        page: "DragonClasses",
        title: "HTTYD Dragon Classes Explained: Strike, Stoker, Boulder & More",
        description:
            "Every How to Train Your Dragon dragon class explained: Strike, Stoker, Boulder, Tidal, Mystery, Sharp and Tracker, with example dragons from each.",
        type: "article",
        priority: 0.8,
        changefreq: "monthly",
    },
    {
        path: "/dragons/",
        page: "DragonList",
        title: "HTTYD Dragon List: Every How to Train Your Dragon Dragon",
        description:
            "The full list of How to Train Your Dragon dragons: every species from the movies, Race to the Edge, Rise of Berk and School of Dragons, sorted by class.",
        type: "article",
        priority: 0.9,
        changefreq: "monthly",
    },
    {
        path: "/about/",
        page: "About",
        title: "About HTTYD Quiz",
        description: "Who makes HTTYD Quiz, why it exists, where the dragon list comes from and what's coming next.",
        type: "website",
        priority: 0.5,
        changefreq: "yearly",
    },
    {
        path: "/contact/",
        page: "Contact",
        title: "Contact HTTYD Quiz",
        description: "Missing dragon, typo, bug or privacy question? Here's how to get in touch with HTTYD Quiz.",
        type: "website",
        priority: 0.4,
        changefreq: "yearly",
    },
    {
        path: "/privacy/",
        page: "Privacy",
        title: "Privacy Policy | HTTYD Quiz",
        description:
            "What happens to your data on HTTYD Quiz: Google AdSense ad cookies, Google Analytics, your consent choices and your rights under GDPR and CCPA.",
        type: "website",
        priority: 0.3,
        changefreq: "yearly",
    },
    {
        path: "/cookies/",
        page: "Cookies",
        title: "Cookie Policy | HTTYD Quiz",
        description: "Every cookie HTTYD Quiz might use, what it's for, and how to change your choices.",
        type: "website",
        priority: 0.3,
        changefreq: "yearly",
    },
    {
        path: "/terms/",
        page: "Terms",
        title: "Terms of Service | HTTYD Quiz",
        description: "The ground rules for using HTTYD Quiz, an unofficial fan made How to Train Your Dragon quiz.",
        type: "website",
        priority: 0.3,
        changefreq: "yearly",
    },
    ...PROFILE_ROUTES,
];

export const NOT_FOUND = {
    path: "/404.html",
    page: "NotFound",
    title: "Page Not Found | HTTYD Quiz",
    description: "We couldn't find that page. Head back to HTTYD Quiz and keep naming dragons.",
    type: "website",
    noindex: true,
};

export const REDIRECTS = {
    "/about.html": "/about/",
    "/privacy.html": "/privacy/",
    "/terms.html": "/terms/",
};

export const routeFor = (path) => ROUTES.find((r) => r.path === path) || NOT_FOUND;

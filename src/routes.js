export const ROUTES = [
    {
        path: "/",
        page: "Home",
        title: "HTTYD Quiz: Can You Name Every Dragon?",
        description:
            "How many How to Train Your Dragon dragons can you name? Race the clock to name every species from the movies, shows and games. Free, no sign up.",
        type: "website",
        priority: 1.0,
        changefreq: "weekly",
    },
    {
        path: "/how-to-play/",
        page: "HowToPlay",
        title: "How to Play the HTTYD Dragon Quiz",
        description:
            "How the HTTYD dragon quiz works: the rules, game modes, timer, filters, a few handy tricks and answers to common questions.",
        type: "article",
        priority: 0.8,
        changefreq: "monthly",
    },
    {
        path: "/dragon-classes/",
        page: "DragonClasses",
        title: "HTTYD Dragon Classes Explained: Strike, Stoker, Boulder & More",
        description:
            "A fan guide to the eight dragon classes in How to Train Your Dragon: what makes each one tick, dragons you probably know, and how many are in the quiz.",
        type: "article",
        priority: 0.8,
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

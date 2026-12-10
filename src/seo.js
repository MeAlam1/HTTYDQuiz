import {SITE, absoluteUrl} from "./site.js";
import {FAQ} from "./content/faq.js";

const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const shortName = (route) => route.title.split(/ \| |: /)[0];

function structuredData(route, url) {
    const website = {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        alternateName: ["How to Train Your Dragon Quiz", "HTTYD Dragon Quiz", "HTTYD Trivia"],
        description: "A free, unofficial How to Train Your Dragon quiz and HTTYD trivia game where you race the clock to name every dragon species.",
        inLanguage: "en",
        publisher: {"@id": `${SITE.url}/#author`},
    };
    const author = {
        "@type": "Person",
        "@id": `${SITE.url}/#author`,
        name: SITE.author,
        url: "https://github.com/MeAlam1",
    };
    const graph = [website, author];

    if (route.path === "/") {
        graph.push({
            "@type": "WebApplication",
            "@id": `${url}#app`,
            name: SITE.name,
            url,
            description: route.description,
            applicationCategory: "GameApplication",
            genre: "Trivia quiz",
            keywords: "HTTYD quiz, How to Train Your Dragon quiz, dragon quiz, name all the dragons, HTTYD dragon list, HTTYD trivia, Toothless, Night Fury",
            operatingSystem: "Any",
            browserRequirements: "Requires JavaScript",
            isAccessibleForFree: true,
            inLanguage: "en",
            offers: {"@type": "Offer", price: "0", priceCurrency: "USD"},
            author: {"@id": `${SITE.url}/#author`},
        });
        return graph;
    }

    const breadcrumb = {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
            {"@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/`},
            ...(route.parent
                ? [{"@type": "ListItem", position: 2, name: route.parent.name, item: absoluteUrl(route.parent.path)}]
                : []),
            {"@type": "ListItem", position: route.parent ? 3 : 2, name: shortName(route), item: url},
        ],
    };
    graph.push(breadcrumb);

    if (route.type === "article") {
        graph.push({
            "@type": "Article",
            "@id": `${url}#article`,
            headline: route.title,
            description: route.description,
            url,
            mainEntityOfPage: url,
            image: absoluteUrl("/og-image.png"),
            datePublished: "2026-06-01",
            dateModified: SITE.lastUpdated,
            inLanguage: "en",
            author: {"@id": `${SITE.url}/#author`},
            publisher: {"@id": `${SITE.url}/#author`},
            isPartOf: {"@id": `${SITE.url}/#website`},
            breadcrumb: {"@id": `${url}#breadcrumb`},
        });
    } else {
        const type = route.page === "About" ? "AboutPage" : route.page === "Contact" ? "ContactPage" : "WebPage";
        graph.push({
            "@type": type,
            "@id": `${url}#webpage`,
            url,
            name: route.title,
            description: route.description,
            inLanguage: "en",
            dateModified: SITE.lastUpdated,
            isPartOf: {"@id": `${SITE.url}/#website`},
            breadcrumb: {"@id": `${url}#breadcrumb`},
        });
    }

    if (route.page === "HowToPlay") {
        graph.push({
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: FAQ.map(({q, a}) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: {"@type": "Answer", text: a},
            })),
        });
    }
    return graph;
}

export function headTags(route) {
    const isNotFound = Boolean(route.noindex);
    const url = absoluteUrl(route.path);
    const image = absoluteUrl("/og-image.png");
    const imageAlt = "HTTYD Quiz: can you name every dragon?";

    const tags = [
        `<title>${esc(route.title)}</title>`,
        `<meta name="description" content="${esc(route.description)}">`,
        isNotFound
            ? `<meta name="robots" content="noindex, follow">`
            : `<meta name="robots" content="index, follow, max-image-preview:large">`,
        isNotFound ? "" : `<link rel="canonical" href="${esc(url)}">`,
        `<meta property="og:site_name" content="${esc(SITE.name)}">`,
        `<meta property="og:locale" content="${SITE.locale}">`,
        `<meta property="og:type" content="${route.type === "article" ? "article" : "website"}">`,
        `<meta property="og:title" content="${esc(route.title)}">`,
        `<meta property="og:description" content="${esc(route.description)}">`,
        isNotFound ? "" : `<meta property="og:url" content="${esc(url)}">`,
        `<meta property="og:image" content="${esc(image)}">`,
        `<meta property="og:image:width" content="1200">`,
        `<meta property="og:image:height" content="630">`,
        `<meta property="og:image:alt" content="${esc(imageAlt)}">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        `<meta name="twitter:title" content="${esc(route.title)}">`,
        `<meta name="twitter:description" content="${esc(route.description)}">`,
        `<meta name="twitter:image" content="${esc(image)}">`,
        `<meta name="twitter:image:alt" content="${esc(imageAlt)}">`,
    ];
    if (!isNotFound) {
        const json = JSON.stringify({"@context": "https://schema.org", "@graph": structuredData(route, url)});
        tags.push(`<script type="application/ld+json">${json.replace(/</g, "\\u003c")}</script>`);
    }
    return tags.filter(Boolean).join("\n    ");
}

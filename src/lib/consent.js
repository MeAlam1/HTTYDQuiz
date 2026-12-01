import {ADS, ANALYTICS, NEEDS_CONSENT} from "../site.js";

const TCF_WAIT_MS = 10000;

let resolveAdsReady;
export const adsReady = new Promise((resolve) => {
    resolveAdsReady = resolve;
});

let adsLoaded = false;
let gaLoaded = false;
let started = false;

function gtag() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
}

function loadScript(src, attrs = {}) {
    const s = document.createElement("script");
    s.async = true;
    s.src = src;
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    document.head.appendChild(s);
    return s;
}

function consentStateFrom(tcData) {
    if (tcData.gdprApplies === false) {
        return {
            ad_storage: "granted",
            ad_user_data: "granted",
            ad_personalization: "granted",
            analytics_storage: "granted",
        };
    }
    const p = tcData.purpose?.consents || {};
    const g = (ok) => (ok ? "granted" : "denied");
    return {
        ad_storage: g(p[1]),
        ad_user_data: g(p[1] && p[7]),
        ad_personalization: g(p[3] && p[4]),
        analytics_storage: g(p[1] && p[8]),
    };
}

function loadAds() {
    if (adsLoaded || !ADS.enabled) return;
    adsLoaded = true;
    loadScript(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.client}`, {
        crossorigin: "anonymous",
    });
    resolveAdsReady(true);
}

function loadAnalytics() {
    if (gaLoaded || !ANALYTICS.gaId) return;
    gaLoaded = true;
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS.gaId}`);
    gtag("js", new Date());
    gtag("config", ANALYTICS.gaId);
}

function onDecision(tcData) {
    const state = consentStateFrom(tcData);
    gtag("consent", "update", state);
    loadAds();
    if (state.analytics_storage === "granted") loadAnalytics();
}

function waitForTcfApi() {
    return new Promise((resolve) => {
        const start = Date.now();
        const check = () => {
            if (typeof window.__tcfapi === "function") resolve(window.__tcfapi);
            else if (Date.now() - start > TCF_WAIT_MS) resolve(null);
            else setTimeout(check, 100);
        };
        check();
    });
}

export async function initConsent() {
    if (started || !NEEDS_CONSENT || typeof window === "undefined") return;
    started = true;

    const tcfapi = await waitForTcfApi();
    if (!tcfapi) {
        if (import.meta.env.DEV) console.info("[consent] No TCF CMP detected; ads and analytics stay off.");
        return;
    }
    tcfapi("addEventListener", 2, (tcData, success) => {
        if (!success || !tcData) return;
        if (tcData.gdprApplies === false || tcData.eventStatus === "tcloaded" || tcData.eventStatus === "useractioncomplete") {
            onDecision(tcData);
        }
    });
}

export function openConsentSettings() {
    window.googlefc = window.googlefc || {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    window.googlefc.callbackQueue.push({
        CONSENT_DATA_READY: () => window.googlefc.showRevocationMessage?.(),
    });
}

export const consentManagerAvailable = ADS.enabled;

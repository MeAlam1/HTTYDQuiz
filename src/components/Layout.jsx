import {SITE} from "../site.js";
import {LEGAL, NAV} from "../nav.js";
import {consentManagerAvailable, openConsentSettings} from "../lib/consent.js";

function toggleTheme() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const system = systemDark ? "dark" : "light";
    const current = meta?.content === "dark" || meta?.content === "light" ? meta.content : system;
    const target = current === "dark" ? "light" : "dark";
    try {
        if (target === system) localStorage.removeItem("color-scheme");
        else localStorage.setItem("color-scheme", target);
    } catch {
        void 0;
    }
    if (meta) meta.content = target === system ? "light dark" : target;
}

function ThemeToggle() {
    return (
        <button type="button" className="theme-btn" onClick={toggleTheme}>
            <svg className="theme-btn__moon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path fill="currentColor" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>
            </svg>
            <svg className="theme-btn__sun" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="12" cy="12" r="4.5" fill="currentColor"/>
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                      d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
            </svg>
            <span className="theme-btn__to-dark sr-only">Switch to dark mode</span>
            <span className="theme-btn__to-light sr-only">Switch to light mode</span>
        </button>
    );
}

export function SiteHeader({path}) {
    return (
        <header className="topbar">
            <ThemeToggle/>
            <a className="wordmark" href="/" aria-label={`${SITE.name} home`}>
                httyd<span>quiz</span>
            </a>
            <nav className="topnav" aria-label="Main">
                <ul>
                    {NAV.map((item) => (
                        <li key={item.href}>
                            <a href={item.href} aria-current={item.href === path ? "page" : undefined}>{item.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export function SiteFooter() {
    return (
        <footer className="footer">
            <div className="wrap">
                <p className="footer__lead">
                    Made by <a href={SITE.repo} rel="noopener">{SITE.author}</a>. Spotted a missing dragon or a bug?{" "}
                    <a href={SITE.issues} rel="noopener">Open an issue on GitHub</a> or head to the{" "}
                    <a href="/contact/">contact page</a>.
                </p>
                <nav className="footer__links" aria-label="Footer">
                    {[...NAV.slice(1), ...LEGAL].map((item) => (
                        <a key={item.href} href={item.href}>{item.label}</a>
                    ))}
                    {consentManagerAvailable && (
                        <button type="button" className="footer__btn" onClick={openConsentSettings}>
                            Privacy &amp; cookie settings
                        </button>
                    )}
                </nav>
                <p className="footer__small">
                    Dragon pictures come from the{" "}
                    <a href="https://howtotrainyourdragon.fandom.com/" rel="noopener">How to Train Your Dragon Wiki</a>.
                </p>
                <p className="footer__small">
                    This is an unofficial fan project. <em>How to Train Your Dragon</em> and everything in it belongs to
                    DreamWorks Animation. We're not linked to or endorsed by them. © {__BUILD_YEAR__} {SITE.name}
                </p>
            </div>
        </footer>
    );
}

export default function Layout({path, children}) {
    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <svg className="sea" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path className="sea__back" d="M0 120c160-60 320-60 480 0s320 60 480 0 320-60 480 0v200H0z"/>
                <path className="sea__front" d="M0 200c180-50 360-50 540 0s360 50 540 0 270-40 360-20v140H0z"/>
            </svg>
            <SiteHeader path={path}/>
            <main id="main" tabIndex={-1}>
                <div className="wrap">{children}</div>
            </main>
            <SiteFooter/>
        </>
    );
}

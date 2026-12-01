import {PageHeader, Prose} from "../components/Page.jsx";
import {SITE} from "../site.js";
import {consentManagerAvailable, openConsentSettings} from "../lib/consent.js";

const ROWS = [
    {
        group: "Strictly necessary",
        items: [
            ["color-scheme", "This site (local storage)", "Remembers if you picked light or dark mode (only if you actually changed it).", "Until cleared"],
            ["FCCDCF, FCNEC", "Google consent platform", "Saves your consent choices (the TCF string) so the banner doesn't pop up every visit.", "Up to 13 months"],
        ],
    },
    {
        group: "Advertising (only with consent where required)",
        items: [
            ["__gads, __gpi", "Google AdSense", "Stops you seeing the same ad too often, measures ads and helps catch fraud.", "Up to 13 months"],
            ["IDE, DSID", "Google (doubleclick.net)", "The DoubleClick cookie. Used to show personalised ads and see how well they do.", "Up to 13 months"],
            ["test_cookie", "Google (doubleclick.net)", "Checks if your browser accepts cookies.", "15 minutes"],
            ["Various", "Ad vendors approved by Google", "Showing and measuring ads, by vendors you allow in the consent banner.", "Varies by vendor"],
        ],
    },
    {
        group: "Analytics (only with consent where required)",
        items: [
            ["_ga, _ga_<ID>", "Google Analytics 4", "Tells visits apart so we get combined stats on how the site is used.", "Up to 2 years"],
        ],
    },
];

export default function Cookies() {
    return (
        <article>
            <PageHeader crumb="Cookie Policy" title="Cookie Policy" updated={SITE.lastUpdatedLabel}
                        lead="Which cookies (and similar stuff) HTTYD Quiz might use, what they're for, and how to control them."/>
            <Prose>
                <h2>What are cookies?</h2>
                <p>
                    Cookies are tiny text files a website saves in your browser. There's similar stuff too, like local
                    storage, pixels and device IDs. Some of it is needed for the site to work. The rest, like ad and
                    analytics cookies, is optional.
                </p>

                <h2>How we ask</h2>
                <p>
                    If you're visiting from the EEA, the UK or Switzerland, you'll see a consent banner the first time you
                    come by. It comes from Google's consent tool, which is certified under IAB TCF v2.2. No ad or
                    analytics scripts load until you choose. You can accept everything, reject everything, or pick
                    and choose purposes and vendors.
                </p>
                {consentManagerAvailable && (
                    <p>
                        <button type="button" className="btn btn--plain" onClick={openConsentSettings}>
                            Change my cookie choices
                        </button>
                    </p>
                )}

                <h2>What we use</h2>
                <p>
                    Google changes cookie names from time to time, so treat this as the main ones you're likely to see.
                </p>
                {ROWS.map(({group, items}) => (
                    <section key={group}>
                        <h3>{group}</h3>
                        <div className="table-wrap table-wrap--wide" tabIndex={0} role="region" aria-label={`${group} cookies`}>
                            <table>
                                <thead>
                                <tr>
                                    <th scope="col">Name</th>
                                    <th scope="col">Provider</th>
                                    <th scope="col">Purpose</th>
                                    <th scope="col">Duration</th>
                                </tr>
                                </thead>
                                <tbody>
                                {items.map(([name, provider, purpose, duration]) => (
                                    <tr key={name}>
                                        <th scope="row"><code>{name}</code></th>
                                        <td>{provider}</td>
                                        <td>{purpose}</td>
                                        <td>{duration}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                ))}

                <h2>Handling cookies in your browser</h2>
                <p>
                    You can also block or clear cookies in your browser settings. Blocking all of them can break some
                    sites, but the quiz will work just fine. Here's how in{" "}
                    <a href="https://support.google.com/chrome/answer/95647" rel="noopener">Chrome</a>,{" "}
                    <a href="https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox" rel="noopener">Firefox</a>,{" "}
                    <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" rel="noopener">Safari</a> and{" "}
                    <a href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                       rel="noopener">Edge</a>.
                </p>
                <p>
                    Want to turn off personalised ads everywhere? Try{" "}
                    <a href="https://adssettings.google.com/" rel="noopener">Google Ads Settings</a>,{" "}
                    <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a> or{" "}
                    <a href="https://www.youronlinechoices.eu/" rel="noopener">youronlinechoices.eu</a>. There's more in
                    our <a href="/privacy/">privacy policy</a>.
                </p>
            </Prose>
        </article>
    );
}

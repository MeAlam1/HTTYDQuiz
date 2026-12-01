import {PageHeader, Prose} from "../components/Page.jsx";
import {SITE} from "../site.js";

function ContactLine() {
    return SITE.contactEmail ? (
        <>by email at <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>, </>
    ) : null;
}

export default function Privacy() {
    return (
        <article>
            <PageHeader crumb="Privacy Policy" title="Privacy Policy" updated={SITE.lastUpdatedLabel}
                        lead="What happens to your data when you visit HTTYD Quiz, who handles it, and what you can do about it."/>
            <Prose>
                <h2>The short version</h2>
                <ul>
                    <li>You don't need to give us your name, email or anything else to play.</li>
                    <li>Your quiz progress stays in your browser. We never see it.</li>
                    <li>
                        The site shows ads from <strong>Google AdSense</strong> and may count visits with{" "}
                        <strong>Google Analytics</strong>. Both use cookies and similar tech. If you're in the UK, EEA or
                        Switzerland, they don't run until you've made your choice in our consent banner.
                    </li>
                    <li>You can change your mind any time with the "Privacy &amp; cookie settings" link in the footer.</li>
                </ul>

                <h2>Who's responsible</h2>
                <p>
                    HTTYD Quiz ({SITE.url.replace(/^https?:\/\//, "")}) is an unofficial fan project run by {SITE.author}{" "}
                    ("we" or "us"). You can reach us <ContactLine/>through{" "}
                    <a href={SITE.issues} rel="noopener">GitHub</a>, or via the <a href="/contact/">contact page</a>.
                </p>

                <h2>What we handle</h2>
                <h3>Stuff that stays in your browser</h3>
                <p>
                    The quiz runs completely in your browser. Your guesses, score and timer live in memory and disappear
                    when you close or reload the page. If you switch between light and dark mode, we remember that in your
                    browser's local storage (under the key <code>color-scheme</code>). None of it gets sent to us.
                </p>
                <h3>Server logs</h3>
                <p>
                    The site is hosted on GitHub Pages. Like any web host, GitHub sees basic technical info such as your
                    IP address, browser type and which page you asked for, so it can deliver the site and keep it safe.
                    The{" "}
                    <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                       rel="noopener">GitHub Privacy Statement</a> has the details.
                </p>
                <h3>Ads and analytics data</h3>
                <p>
                    If you allow it, Google collects things like your IP address, device and browser details, cookie IDs,
                    the pages you visit and how you interact with ads. All we get back are combined reports that don't
                    identify you.
                </p>

                <h2>Google AdSense and ad cookies</h2>
                <p>
                    We use Google AdSense (run by Google LLC and Google Ireland Limited) to show ads. Here's what Google
                    asks us to tell you:
                </p>
                <ul>
                    <li>
                        <strong>Third party vendors, including Google, use cookies to serve ads based on your previous
                            visits to this website or other websites.</strong>
                    </li>
                    <li>
                        Google's advertising cookies, including the <strong>DoubleClick cookie</strong> (set on the
                        doubleclick.net domain), let Google and its partners show you ads based on your visits to this site
                        and other sites on the internet.
                    </li>
                    <li>
                        Other <strong>third party vendors and ad networks</strong> approved by Google may also show ads here
                        and may use cookies, web beacons and similar tech to do it. You can see the full list in our consent
                        banner and on Google's{" "}
                        <a href="https://support.google.com/admanager/answer/9012903" rel="noopener">ad technology providers</a>{" "}
                        page.
                    </li>
                    <li>
                        <strong>Personalised ads</strong> only show up if you say yes (where that's required). Otherwise
                        Google may show non personalised or limited ads, which are based on general things like the page
                        you're on and your rough location, not your browsing history.
                    </li>
                </ul>
                <h3>How to turn off personalised ads</h3>
                <ul>
                    <li>Change your choice in our consent banner any time with the "Privacy &amp; cookie settings" link in the footer.</li>
                    <li>
                        Turn off personalised ads from Google in{" "}
                        <a href="https://adssettings.google.com/" rel="noopener">Google Ads Settings</a> (My Ad Center).
                    </li>
                    <li>
                        Opt out of personalised ads from lots of other vendors at{" "}
                        <a href="https://www.aboutads.info/choices/" rel="noopener">www.aboutads.info</a> (US) or{" "}
                        <a href="https://www.youronlinechoices.eu/" rel="noopener">www.youronlinechoices.eu</a> (EU).
                    </li>
                    <li>Block or delete cookies in your browser settings.</li>
                </ul>
                <p>
                    Want to know more? Check out{" "}
                    <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses
                        information from sites or apps that use its services</a> and{" "}
                    <a href="https://policies.google.com/technologies/ads" rel="noopener">Google's advertising policy</a>.
                </p>

                <h2>Google Analytics</h2>
                <p>
                    If you say yes, we use Google Analytics 4 to see how many people visit, which pages they use and
                    roughly where they come from, so we can make the quiz better. Analytics cookies aren't set unless you
                    allow measurement in the consent banner. See{" "}
                    <a href="https://policies.google.com/privacy" rel="noopener">Google's Privacy Policy</a>.
                </p>

                <h2>The consent banner</h2>
                <p>
                    If you're visiting from the EEA, the UK or Switzerland, you'll see a consent banner from Google's
                    consent tool, which is certified under the IAB Europe Transparency &amp; Consent Framework (TCF) v2.2.
                    Until you choose, no ad or analytics scripts load at all. We also use Google Consent Mode v2 so
                    Google's services stick to what you picked. Your choice gets saved in a cookie so the banner doesn't
                    pop up every time. The <a href="/cookies/">cookie policy</a> has more.
                </p>

                <h2>Legal bases (GDPR and UK GDPR)</h2>
                <ul>
                    <li><strong>Consent</strong> (Art. 6(1)(a)) for ad and analytics cookies.</li>
                    <li>
                        <strong>Legitimate interests</strong> (Art. 6(1)(f)) for running the site safely and remembering your
                        consent choice.
                    </li>
                </ul>

                <h2>Your rights</h2>
                <p>
                    Depending on where you live, you may be able to see, fix, delete or take a copy of your personal data,
                    object to or limit how it's used, and take back your consent at any time (that doesn't affect anything
                    that already happened). Since we don't hold anything that identifies you, the easiest route is usually
                    changing your choice in the banner and using{" "}
                    <a href="https://myaccount.google.com/data-and-privacy" rel="noopener">Google's privacy tools</a>.
                    You're also welcome to contact us and we'll help. And you can always complain to your local data
                    protection authority.
                </p>

                <h2>US state privacy rights (including California)</h2>
                <p>
                    We don't sell personal information for money. Showing personalised ads might count as "sharing" or
                    "targeted advertising" under some US state laws. You can opt out with the consent settings link in the
                    footer or through Google Ads Settings.
                </p>

                <h2>Kids</h2>
                <p>
                    The quiz is fine for all ages, but it isn't aimed at children under 13 (or under 16 in the EEA), and we
                    don't knowingly collect personal info from kids. If you're a parent and think your child has shared
                    personal info, get in touch and we'll help get it removed.
                </p>

                <h2>International transfers and how long data is kept</h2>
                <p>
                    Google and GitHub may handle data in the United States and other countries. Google relies on the EU
                    and US Data Privacy Framework and Standard Contractual Clauses for these transfers. Google decides how
                    long ad and analytics data is kept; the <a href="/cookies/">cookie policy</a> lists how long each
                    cookie lasts.
                </p>

                <h2>Changes</h2>
                <p>
                    If the way the site handles data changes, we'll update this page. The date at the top tells you when
                    it last changed.
                </p>
            </Prose>
        </article>
    );
}

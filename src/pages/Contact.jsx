import {PageHeader, Prose} from "../components/Page.jsx";
import {SITE} from "../site.js";

export default function Contact() {
    return (
        <article>
            <PageHeader
                crumb="Contact"
                title="Get in touch"
                lead="Missing dragon? Typo? Something broken? Privacy question? Here's how to reach us."
            />
            <Prose>
                <div className="contact-grid">
                    <section className="contact-card" aria-labelledby="contact-github">
                        <h2 id="contact-github">GitHub issues</h2>
                        <p>
                            The quickest way to report a mistake or ask for a feature. You can also see what other people
                            have reported and follow along.
                        </p>
                        <a className="btn btn--fire" href={SITE.issues} rel="noopener">Open an issue</a>
                    </section>
                    {SITE.contactEmail ? (
                        <section className="contact-card" aria-labelledby="contact-email">
                            <h2 id="contact-email">Email</h2>
                            <p>For anything you'd rather not post in public, including privacy and data requests.</p>
                            <a className="btn btn--plain" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
                        </section>
                    ) : null}
                </div>

                <h2>What to tell us</h2>
                <ul>
                    <li>
                        <strong>Missing or wrong dragon:</strong> the dragon's name, its class, and where it shows up
                        (which movie, episode or game).
                    </li>
                    <li>
                        <strong>Bug:</strong> what you did, what you expected, what actually happened, and which browser
                        and device you were on.
                    </li>
                    <li>
                        <strong>Privacy request:</strong> what you'd like us to do. We barely collect anything ourselves
                        (the <a href="/privacy/">privacy policy</a> has the details), but we're happy to help with anything
                        involving our ad and analytics partners.
                    </li>
                </ul>

                <h2>How fast will I hear back?</h2>
                <p>
                    HTTYD Quiz is a small hobby project, so most messages get a reply within a few days. Privacy requests
                    always get answered within 30 days.
                </p>

                <h2>Advertising or business stuff</h2>
                <p>
                    We don't sell sponsored spots or links. All the ads on the site come through Google AdSense.
                </p>
            </Prose>
        </article>
    );
}

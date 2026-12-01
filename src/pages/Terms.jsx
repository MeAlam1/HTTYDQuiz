import {PageHeader, Prose} from "../components/Page.jsx";
import {SITE} from "../site.js";

export default function Terms() {
    return (
        <article>
            <PageHeader crumb="Terms of Service" title="Terms of Service" updated={SITE.lastUpdatedLabel}
                        lead="The ground rules for using HTTYD Quiz. By using the site, you're agreeing to them."/>
            <Prose>
                <h2>1. About the service</h2>
                <p>
                    HTTYD Quiz is a free, unofficial fan made quiz about <em>How to Train Your Dragon</em>, run by{" "}
                    {SITE.author}. It's just for fun (and maybe learning a few dragon names).
                </p>

                <h2>2. Using the site</h2>
                <p>Feel free to use the quiz for personal, non commercial fun. Just please don't:</p>
                <ul>
                    <li>mess with the site, its security, or anyone else's use of it;</li>
                    <li>use bots or scripts to scrape it, flood it, or click on it or its ads;</li>
                    <li>use it for anything illegal.</li>
                </ul>

                <h2>3. Intellectual property</h2>
                <p>
                    <em>How to Train Your Dragon</em>, its characters, dragon names and artwork belong to DreamWorks
                    Animation LLC and their respective owners. We're not linked to, endorsed or sponsored by them. Dragon
                    pictures are loaded from a third party fan wiki so you can recognise them in the quiz. If you own the
                    rights to something here and want it taken down, just <a href="/contact/">get in touch</a> and we'll
                    sort it out quickly.
                </p>
                <p>
                    You can look at the quiz's code on <a href={SITE.repo} rel="noopener">GitHub</a>. Please don't
                    republish the site's own text or design without asking first.
                </p>

                <h2>4. Ads and links to other sites</h2>
                <p>
                    The site shows ads from Google AdSense and links out to other websites. We don't control those, so
                    we're not responsible for what advertisers or other sites say, sell or do.
                </p>

                <h2>5. Privacy</h2>
                <p>
                    Our <a href="/privacy/">Privacy Policy</a> and <a href="/cookies/">Cookie Policy</a> explain what
                    happens to your data on the site.
                </p>

                <h2>6. No guarantees</h2>
                <p>
                    The site comes "as is" and "as available". We can't promise the dragon list is perfect or that the
                    site will always be up, and we don't give any other warranties either, express or implied (including
                    fitness for a particular purpose and non infringement).
                </p>

                <h2>7. Liability</h2>
                <p>
                    As far as the law allows, we're not liable for any indirect, incidental or consequential loss from
                    using the site. Nothing here limits liability that the law says can't be limited.
                </p>

                <h2>8. Changes</h2>
                <p>
                    We might update the site or these terms now and then. The "last updated" date shows the latest
                    version. If you keep using the site after a change, you're accepting the new terms.
                </p>

                <h2>9. Contact</h2>
                <p>Questions about any of this? Drop us a line on the <a href="/contact/">contact page</a>.</p>
            </Prose>
        </article>
    );
}

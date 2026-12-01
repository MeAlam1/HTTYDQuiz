import AdSlot from "../components/AdSlot.jsx";
import {CtaCard, PageHeader, Prose} from "../components/Page.jsx";
import {SITE} from "../site.js";
import {getDragons, getOrigins} from "../lib/dragons.js";

export default function About() {
    const total = new Set(getDragons().map((d) => d.key)).size;
    return (
        <article>
            <PageHeader
                crumb="About"
                title="About HTTYD Quiz"
                lead="A fan made naming game for anyone who's ever argued about whether a Gronckle could outfly a Hotburple."
            />
            <Prose>
                <h2>What is this?</h2>
                <p>
                    HTTYD Quiz is a free browser game with one simple question: how many dragons from{" "}
                    <em>How to Train Your Dragon</em> can you name? Right now the board has {total} species from{" "}
                    {getOrigins().length} different places (the movies, the TV shows, the games and the comics), all
                    sorted into the same classes the Vikings on Berk use.
                </p>
                <p>
                    No accounts, no paywalls, nothing to install. Open the page, start typing, and see how far your
                    memory gets you.
                </p>

                <h2>Who makes it?</h2>
                <p>
                    It's built and looked after by {SITE.author}, a big fan of the franchise, as a hobby project. All the
                    code is up on <a href={SITE.repo} rel="noopener">GitHub</a>, so anyone can suggest dragons, point out
                    mistakes or help make it better.
                </p>

                <h2>Why?</h2>
                <p>
                    Naming quizzes are a great way to find out how much you really remember, and this franchise has a
                    ridiculous number of dragons. Between the movies, three TV shows and years of game updates, even big
                    fans run into species they've never heard of. Whether you're speedrunning the whole board or just
                    learning one class, the idea is to have fun exploring them all.
                </p>

                <AdSlot slot="inContent"/>

                <h2>Where does the dragon list come from?</h2>
                <p>
                    The species, their classes and where they come from are all based on the movies, shows and games,
                    with the fan wiki used as a reference. Pictures only show up once you've named a dragon, and they're
                    loaded from the{" "}
                    <a href="https://howtotrainyourdragon.fandom.com/" rel="noopener">How to Train Your Dragon Wiki</a>.
                    All the characters, names and images belong to their owners.
                </p>
                <p>
                    Spotted something wrong? Dragons sometimes switch classes between sources, and new ones keep popping
                    up in game updates. Just <a href="/contact/">let us know</a> and it'll get fixed.
                </p>

                <h2>Coming up</h2>
                <ul>
                    <li>An optional filter for dragons from <em>The Nine Realms</em>.</li>
                    <li>An optional filter for <em>Rescue Riders</em> dragons.</li>
                    <li>A leaderboard so you can see how your best times stack up against other fans.</li>
                </ul>

                <h2>Not official</h2>
                <p>
                    Just so it's clear: this is a fan project. It's not linked to, endorsed by or sponsored by
                    DreamWorks Animation, Universal Pictures or anyone they work with. Ads help keep it free, and you can
                    read how they work here in the <a href="/privacy/">privacy policy</a>.
                </p>

                <CtaCard/>
            </Prose>
        </article>
    );
}

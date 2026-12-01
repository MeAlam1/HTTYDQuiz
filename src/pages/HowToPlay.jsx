import AdSlot from "../components/AdSlot.jsx";
import {CtaCard, PageHeader, Prose} from "../components/Page.jsx";
import {FAQ} from "../content/faq.js";

export default function HowToPlay() {
    return (
        <article>
            <PageHeader
                crumb="How to Play"
                title="How to play the HTTYD dragon quiz"
                lead="The rules, the game modes, the timer and the filters, plus a few tricks for clearing the whole board."
            />
            <Prose>
                <h2>The goal</h2>
                <p>
                    Every empty circle on the board is a dragon. Your job is to name as many as you can. Each right answer
                    shows you the dragon and bumps your score up by one. Fill in every circle and you'll get your final
                    time.
                </p>

                <h2>Starting a run</h2>
                <ol>
                    <li>Click or tap the <strong>Name a dragon</strong> box at the top of the quiz.</li>
                    <li>Start typing. The timer kicks off as soon as you type your first letter.</li>
                    <li>
                        The moment what you've typed matches a dragon, it counts. No need to hit Enter. The box clears
                        itself so you can go again.
                    </li>
                    <li>Keep going until you've got them all, the countdown runs out, or you decide to give up.</li>
                </ol>
                <p>
                    Capitals, accents, extra spaces and hyphens don't matter, but the spelling does. If a name won't go
                    in, try the full species name (so "Hideous Zippleback", not just "Zippleback").
                </p>

                <h2>The buttons</h2>
                <dl className="definition-list">
                    <dt>Pause</dt>
                    <dd>
                        Stops the clock and hides the board so nobody can peek. Hit Resume (or Escape) to pick up right
                        where you left off.
                    </dd>
                    <dt>Give up</dt>
                    <dd>
                        Ends your run but keeps your score on screen. Start typing again or hit Play again for a new
                        run.
                    </dd>
                    <dt>Reset</dt>
                    <dd>Wipes the board and the timer. If you've already found some dragons, it'll check with you first.</dd>
                    <dt>Settings</dt>
                    <dd>Lets you change the game mode, timer, grouping and filters. More on those below.</dd>
                </dl>

                <AdSlot slot="inContent"/>

                <h2>Game modes</h2>
                <h3>All dragons</h3>
                <p>
                    The classic. Every dragon that makes it past your filters. This is the one to play if you're going
                    for a personal best.
                </p>
                <h3>One class</h3>
                <p>
                    Pick one class, like Stoker or Tidal, and only those dragons show up. Strike and Tracker are small,
                    so they make good warm ups. Mystery Class is the biggest and the toughest.
                </p>
                <h3>One origin</h3>
                <p>
                    Stick to a single source, like the first movie, <em>Race to the Edge</em> or{" "}
                    <em>School of Dragons</em>. It's a fun way to find out which part of the franchise you actually know
                    best.
                </p>

                <h2>Timer options</h2>
                <p>
                    <strong>Stopwatch</strong> counts up with no limit, so take as long as you like and compare your
                    finishing times. <strong>Countdown</strong> gives you a set number of minutes (anything from 1 to 180).
                    When it hits zero the run's over and you'll see how many you got.
                </p>

                <h2>Grouping and filters</h2>
                <p>
                    By default the board is grouped by <strong>class</strong>, with a little counter next to each one
                    showing how many you've found. Switch to <strong>origin</strong> if you'd rather see it sorted by
                    movie, show or game. If a dragon appears in a few origins, it shows up in each of those groups, and
                    one right guess fills in all of them.
                </p>
                <p>
                    Filters let you switch individual origins and classes on or off. You always have to keep at least one
                    ticked in each list, and the settings window tells you how many dragons you'll end up with before you
                    hit Apply. Changing settings mid run starts you over, so it'll ask before it does that.
                </p>

                <h2>Tricks for a full board</h2>
                <ul>
                    <li>
                        <strong>Go class by class.</strong> Work through one class at a time and keep an eye on the
                        counters to see where the gaps are.
                    </li>
                    <li>
                        <strong>Think in families.</strong> Loads of dragons share a name pattern or a theme, like the
                        Nightmares, the Zipplebacks, or the big four winged types. One name often reminds you of another.
                    </li>
                    <li>
                        <strong>Go through the riders.</strong> Picture each character and the dragon they rode or
                        trained.
                    </li>
                    <li>
                        <strong>Practise with the countdown.</strong> Quick five minute rounds on one class will train your
                        memory way faster than one huge attempt.
                    </li>
                </ul>

                <h2>Questions people ask</h2>
                <div className="faq">
                    {FAQ.map(({q, a}) => (
                        <details key={q} className="faq__item">
                            <summary>{q}</summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </div>

                <CtaCard text="You know the rules. Let's see how many you can name."/>
            </Prose>
        </article>
    );
}

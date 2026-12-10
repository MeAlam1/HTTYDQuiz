import Quiz from "../components/quiz/Quiz.jsx";
import AdSlot from "../components/AdSlot.jsx";
import ErrorBoundary from "../components/ErrorBoundary.jsx";
import {getClasses} from "../lib/dragons.js";

export default function Home() {
    const classes = getClasses().filter((c) => c !== "Unknown").length;

    return (
        <>
            <h1 className="home-title"><em>How to Train Your Dragon</em> Quiz: how many dragons can you name?</h1>

            <ErrorBoundary label="The quiz">
                <Quiz/>
            </ErrorBoundary>

            <AdSlot slot="belowQuiz"/>

            <div className="panel prose">
                    <h2>How the HTTYD quiz works</h2>
                    <p>
                        Every circle on the board is a dragon you haven't named yet. Start typing and the clock starts
                        ticking. Get a name right and the dragon pops up, the box clears, and you're straight on to the
                        next one. No multiple choice, no hints. Just you, your memory of Berk, and the timer.
                    </p>
                    <p>
                        The board is split into the {classes} dragon classes from the movies and shows (Boulder, Mystery,
                        Sharp, Stoker, Strike, Tidal and Tracker), so you can always see how many of each you've got left.
                        Rather go show by show? Switch the grouping to <em>origin</em> and the board sorts itself by film,
                        series or game instead.
                    </p>

                    <h2>Which dragons are in the quiz?</h2>
                    <p>
                        Every dragon species we could find across the whole franchise. That means the classics like
                        Toothless the Night Fury, the Light Fury, Stormfly's Deadly Nadder, Hookfang's Monstrous Nightmare,
                        Meatlug's Gronckle, Barf and Belch's Hideous Zippleback and Cloudjumper the Stormcutter, plus the
                        giants: the Red Death, the Bewilderbeast and the Screaming Death.
                    </p>
                    <p>
                        It covers all three films (How to Train Your Dragon, HTTYD 2 and The Hidden World), Riders and
                        Defenders of Berk, Race to the Edge, the comics and the games Rise of Berk and School of Dragons.
                        Want to study first? The <a href="/dragons/">full HTTYD dragon list</a> has every answer, and
                        there are in-depth profiles of famous dragons like the{" "}
                        <a href="/dragons/night-fury/">Night Fury</a>,{" "}
                        <a href="/dragons/deadly-nadder/">Deadly Nadder</a> and{" "}
                        <a href="/dragons/bewilderbeast/">Bewilderbeast</a>.
                    </p>

                    <h2>Pick your challenge</h2>
                    <ul className="feature-list">
                        <li>
                            <strong>All dragons.</strong> The whole lot, from the Gronckle all the way down to the weirdest
                            School of Dragons species.
                        </li>
                        <li>
                            <strong>One class.</strong> Just Strike Class, or just Tidal Class. Great for a quick five
                            minute round.
                        </li>
                        <li>
                            <strong>One origin.</strong> See how well you really know a single movie, show or game.
                        </li>
                        <li>
                            <strong>Stopwatch or countdown.</strong> Take your time, or give yourself anywhere from 1 to
                            180 minutes and see how far you get.
                        </li>
                    </ul>

                    <h2>A few tips</h2>
                    <p>
                        Start with the dragons the main gang ride, then go through the classes one by one. Lots of names
                        follow a pattern (think of all the "wing", "tooth" and "breath" dragons), and just saying a class
                        out loud can shake a few names loose. Check out the{" "}
                        <a href="/dragon-classes/">dragon classes guide</a> before a big attempt, or read{" "}
                        <a href="/how-to-play/">how to play</a> if you want every rule and setting explained.
                    </p>
                </div>
        </>
    );
}

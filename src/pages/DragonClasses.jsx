import AdSlot from "../components/AdSlot.jsx";
import {CtaCard, PageHeader, Prose} from "../components/Page.jsx";
import {getDragons, getOrigins} from "../lib/dragons.js";
import {profileByName, profilePath} from "../content/dragonProfiles.js";

const ExampleName = ({name}) => {
    const p = profileByName(name);
    return p ? <a href={profilePath(p)}>{name}</a> : name;
};

const CLASS_INFO = [
    {
        name: "Strike",
        tagline: "Fast, smart and dead accurate",
        text: "These are the top flyers. Strike Class dragons are crazy fast, hit exactly what they aim at, and they're usually really clever too, which is why you hardly ever see one and almost never get to train one. They don't just spray fire everywhere. One perfect shot is more their style.",
        examples: ["Night Fury", "Light Fury", "Skrill", "Triple Stryke"],
    },
    {
        name: "Stoker",
        tagline: "Hot heads who breathe fire",
        text: "Stokers are probably what you picture when someone says \"dragon\". They're all about fire, a lot of them can light their own bodies up, and plenty have the temper to go with it. Some fit in your hand and some are absolutely massive.",
        examples: ["Monstrous Nightmare", "Terrible Terror", "Typhoomerang", "Red Death"],
    },
    {
        name: "Boulder",
        tagline: "Rock eaters built like tanks",
        text: "Boulder Class dragons are heavy, tough and very much ground dwellers. Lots of them eat rocks and turn them into lava blasts, and a few are amazing at tunnelling. They're not the quickest, but good luck knocking one over.",
        examples: ["Gronckle", "Whispering Death", "Screaming Death", "Eruptodon"],
    },
    {
        name: "Tidal",
        tagline: "Kings of the ocean",
        text: "Tidal Class dragons live in or around the sea. Some of them shoot boiling water or sound blasts instead of fire, and the biggest ones (the Alphas) can run entire nests. A good reminder that a lot of the dragon world is hiding under the waves.",
        examples: ["Scauldron", "Thunderdrum", "Bewilderbeast", "Seashocker"],
    },
    {
        name: "Sharp",
        tagline: "Spikes, blades and a bit of an ego",
        text: "Sharp Class is all about pointy bits: blade wings, spiked tails, razor scales. A lot of them are pretty vain and love showing off what they've got. They cut rather than burn, and they tend to be really nimble in the air.",
        examples: ["Timberjack", "Razorwhip", "Speed Stinger", "Stormcutter"],
    },
    {
        name: "Tracker",
        tagline: "Amazing noses, great instincts",
        text: "Tracker Class dragons use their super senses (smell most of all) to follow a trail over land, sea or sky. They're loyal and they don't give up, which is why the Vikings on Berk love them for search and rescue.",
        examples: ["Rumblehorn", "Deadly Nadder", "Mudraker", "Snifflehunch"],
    },
    {
        name: "Mystery",
        tagline: "The weird ones",
        text: "Mystery Class is where the dragons that don't fit anywhere else end up. Ones that camouflage, trick you, hide, or do something nobody else does. It's the biggest class in the quiz, and for most people it's the last one they finish.",
        examples: ["Hideous Zippleback", "Changewing", "Boneknapper", "Death Song"],
    },
    {
        name: "Unknown",
        tagline: "No official class yet",
        text: "A few dragons have never been given an official class. We've put them together here so you can still find them on the board.",
        examples: [],
    },
];

export default function DragonClasses() {
    const dragons = getDragons();
    const countByClass = {};
    const namesByClass = {};
    dragons.forEach((d) => {
        namesByClass[d.class] = namesByClass[d.class] || new Set();
        namesByClass[d.class].add(d.key);
    });
    Object.entries(namesByClass).forEach(([c, set]) => (countByClass[c] = set.size));

    const originCounts = getOrigins().map((o) => [o, new Set(dragons.filter((d) => d.film === o).map((d) => d.key)).size]);

    return (
        <article>
            <PageHeader
                crumb="Dragon Classes"
                title="The dragon classes of How to Train Your Dragon"
                lead="On Berk, dragons get sorted into classes based on what they're best at. Learn the classes and you'll remember way more names in the quiz."
            />
            <Prose>
                <p>
                    The classes come from the Vikings trying to make sense of the dragons they used to fight. Each class
                    groups dragons by something they have in common, like how they attack, where they live or what makes
                    them dangerous, not by how big they are or what colour they are. The quiz board uses the same groups,
                    so the counter next to each class tells you exactly how many you've still got to find.
                </p>

                <nav aria-label="Classes on this page" className="toc">
                    <p className="toc__title">Jump to</p>
                    <ul>
                        {CLASS_INFO.map((c) => (
                            <li key={c.name}><a href={`#${c.name.toLowerCase()}`}>{c.name}</a></li>
                        ))}
                        <li><a href="#origins">Where the dragons come from</a></li>
                    </ul>
                </nav>

                {CLASS_INFO.map((c, i) => (
                    <section key={c.name} aria-labelledby={c.name.toLowerCase()}>
                        <h2 id={c.name.toLowerCase()}>
                            {c.name} Class <span className="h-badge">{countByClass[c.name] || 0} in the quiz</span>
                        </h2>
                        <p className="lede-line">{c.tagline}</p>
                        <p>{c.text}</p>
                        {c.examples.length > 0 && (
                            <p>
                                <strong>You probably know:</strong> {c.examples.map((n, j) => (
                                    <span key={n}>{j > 0 && ", "}<ExampleName name={n}/></span>
                                ))}.
                            </p>
                        )}
                        {i === 2 && <AdSlot slot="inContent"/>}
                    </section>
                ))}

                <h2 id="origins">Where the dragons come from</h2>
                <p>
                    The quiz pulls from the whole franchise, not just the movies. Here's how many species each one adds.
                    Some dragons show up in more than one, so the numbers add up to more than the total.
                </p>
                <div className="table-wrap">
                    <table>
                        <caption className="sr-only">Number of dragon species per origin</caption>
                        <thead>
                        <tr>
                            <th scope="col">Origin</th>
                            <th scope="col" className="num">Dragons</th>
                        </tr>
                        </thead>
                        <tbody>
                        {originCounts.map(([o, n]) => (
                            <tr key={o}>
                                <th scope="row">{o}</th>
                                <td className="num">{n}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                <h2>Using classes in the quiz</h2>
                <p>
                    Open <strong>Settings</strong> and pick <em>One class</em> to practise just one, or stay on{" "}
                    <em>All dragons</em> and use the class counters as a checklist. Most people knock out the small
                    Strike and Tracker classes first and save Mystery Class for last.
                </p>

                <CtaCard text="Think you know your classes? Prove it."/>
            </Prose>
        </article>
    );
}

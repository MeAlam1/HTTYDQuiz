import AdSlot from "../components/AdSlot.jsx";
import {CtaCard, PageHeader, Prose} from "../components/Page.jsx";
import {getClasses, getDragons} from "../lib/dragons.js";
import {PROFILES, profileByName, profilePath} from "../content/dragonProfiles.js";

// One row per species: some dragons appear once per origin in the data.
function speciesByClass() {
    const byKey = new Map();
    getDragons().forEach((d) => {
        const row = byKey.get(d.key) || {name: d.name, class: d.class, origins: []};
        if (!row.origins.includes(d.film)) row.origins.push(d.film);
        byKey.set(d.key, row);
    });
    const rows = [...byKey.values()].sort((a, b) => a.name.localeCompare(b.name));
    return getClasses().map((c) => [c, rows.filter((r) => r.class === c)]);
}

const slug = (c) => `${c.toLowerCase()}-class`;

export default function DragonList() {
    const groups = speciesByClass();
    const total = groups.reduce((n, [, rows]) => n + rows.length, 0);

    return (
        <article>
            <PageHeader
                crumb="Dragon List"
                title="Every How to Train Your Dragon dragon: the full list"
                lead={`All ${total} dragon species in the HTTYD quiz, sorted by class, with where each one comes from.`}
            />
            <Prose>
                <p>
                    This is the complete list of How to Train Your Dragon dragons we use in the quiz, from Toothless the
                    Night Fury to the deep cuts from Rise of Berk and School of Dragons. It covers the three films, Riders
                    and Defenders of Berk, Race to the Edge, the comics and the games. Heads up: these are all the quiz
                    answers, so every class starts folded and every name is hidden until you click it. Try the{" "}
                    <a href="/">quiz</a> first if you want to test yourself.
                </p>

                <nav aria-label="Classes on this page" className="toc">
                    <p className="toc__title">Jump to</p>
                    <ul>
                        {groups.map(([c, rows]) => (
                            <li key={c}><a href={`#${slug(c)}`}>{c} ({rows.length})</a></li>
                        ))}
                    </ul>
                </nav>

                <section id="profiles">
                    <h2>Dragon profiles <span className="h-badge">{PROFILES.length}</span></h2>
                    <p>
                        Want more than a name? These are our write-ups of the best known dragons from the films and
                        TV series: who rides them, what they can do, where they first showed up and a tip for
                        remembering them in the quiz. These pages do give away answers, so save them for after a run.
                    </p>
                    <ul className="profile-grid">
                        {PROFILES.map((p) => (
                            <li key={p.slug}>
                                <a href={profilePath(p)}>
                                    <strong>{p.name}</strong>
                                    <span>{p.class} Class · {p.bestKnown}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <AdSlot slot="inContent"/>

                <h2>Full list by class</h2>
                <p>
                    Every species on the quiz board, folded by class with names hidden. Dragons with a profile link
                    straight to it once revealed.
                </p>

                {groups.map(([c, rows]) => (
                    <details key={c} id={slug(c)} className="faq__item dragon-fold">
                        <summary>
                            <h2>
                                {c === "Unknown" ? "Dragons with no official class" : `${c} Class dragons`}{" "}
                                <span className="h-badge">{rows.length}</span>
                            </h2>
                        </summary>
                        <div className="table-wrap">
                            <table>
                                <caption className="sr-only">{c} Class dragons and where they appear</caption>
                                <thead>
                                <tr>
                                    <th scope="col">Dragon</th>
                                    <th scope="col">Appears in</th>
                                </tr>
                                </thead>
                                <tbody>
                                {rows.map((r) => (
                                    <tr key={r.name}>
                                        <th scope="row">
                                            <details className="spoiler">
                                                <summary>Show dragon</summary>
                                                {profileByName(r.name)
                                                    ? <a href={profilePath(profileByName(r.name))}>{r.name}</a>
                                                    : r.name}
                                            </details>
                                        </th>
                                        <td>{r.origins.join(", ")}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </details>
                ))}

                <p>
                    Want to know what each class means? Read the <a href="/dragon-classes/">dragon classes guide</a>.
                    Spotted a missing dragon? <a href="/contact/">Let us know</a>.
                </p>

                <CtaCard text={`Now close this page and see how many of the ${total} you can name from memory.`}/>
            </Prose>
        </article>
    );
}

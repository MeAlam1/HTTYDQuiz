import AdSlot from "../components/AdSlot.jsx";
import {CtaCard, PageHeader, Prose} from "../components/Page.jsx";
import {PROFILES, profileBySlug, profilePath} from "../content/dragonProfiles.js";
import {getDragons, normalizeName} from "../lib/dragons.js";

const slugFromPath = (path = "") => path.replace(/^\/dragons\/|\/$/g, "");

export default function DragonProfile({path}) {
    const p = profileBySlug(slugFromPath(path));
    if (!p) return null;

    const key = normalizeName(p.name);
    const entries = getDragons().filter((d) => d.key === key);
    const origins = [...new Set(entries.map((d) => d.film))];
    const classes = [...new Set(entries.map((d) => d.class))];
    const classmates = [...new Set(getDragons().filter((d) => d.class === p.class).map((d) => d.key))].length;
    const related = p.related.map(profileBySlug).filter(Boolean);

    return (
        <article>
            <PageHeader
                parent={{href: "/dragons/", label: "Dragons"}}
                crumb={p.name}
                title={`${p.name}: ${p.class} Class dragon`}
                lead={p.summary[0]}
            />
            <Prose>
                <dl className="fact-box">
                    <div><dt>Class</dt><dd><a href="/dragon-classes/">{classes.join(" / ") || p.class}</a></dd></div>
                    <div><dt>First seen</dt><dd>{p.firstSeen}</dd></div>
                    <div><dt>Best known as</dt><dd>{p.bestKnown}</dd></div>
                    {origins.length > 0 && <div><dt>Quiz board origin</dt><dd>{origins.join(", ")}</dd></div>}
                </dl>

                <h2>About the {p.name}</h2>
                {p.summary.slice(1).map((para) => <p key={para.slice(0, 24)}>{para}</p>)}

                <h2>Abilities and traits</h2>
                <ul>
                    {p.abilities.map((a) => <li key={a}>{a}</li>)}
                </ul>

                <AdSlot slot="inContent"/>

                <h2>Quiz tip</h2>
                <p>
                    {p.quizTip} The {p.class} Class has {classmates} species on the quiz board in total.
                </p>

                {related.length > 0 && (
                    <>
                        <h2>Related dragons</h2>
                        <ul className="feature-list">
                            {related.map((r) => (
                                <li key={r.slug}>
                                    <a href={profilePath(r)}><strong>{r.name}</strong></a> ({r.class} Class).{" "}
                                    {r.bestKnown}.
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                <p className="page-note">
                    Written for HTTYD Quiz from the films and TV series. Spotted a mistake?{" "}
                    <a href="/contact/">Tell us</a> and we'll fix it. See all {PROFILES.length} profiles on the{" "}
                    <a href="/dragons/#profiles">dragon list</a>.
                </p>

                <CtaCard text={`Think you can name the ${p.name} and the rest of the ${p.class} Class from memory?`}/>
            </Prose>
        </article>
    );
}

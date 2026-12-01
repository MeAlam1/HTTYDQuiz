import {memo, useMemo} from "react";
import {compareGroupNames} from "../../lib/dragons.js";

function markBroken(e) {
    e.currentTarget.closest(".tile")?.classList.add("tile--broken");
}

function DragonBoard({dragons, found, sortMode}) {
    const groups = useMemo(() => {
        const key = sortMode === "film" ? "film" : "class";
        const map = new Map();
        dragons.forEach((d) => {
            const group = d[key] || "Unknown";
            if (!map.has(group)) map.set(group, new Map());
            const names = map.get(group);
            if (!names.has(d.key)) names.set(d.key, d);
        });
        return [...map.entries()]
            .sort(([a], [b]) => compareGroupNames(a, b))
            .map(([group, names]) => [group, [...names.values()]]);
    }, [dragons, sortMode]);

    if (groups.length === 0) {
        return <p className="panel">No dragons match your settings. Open Settings and loosen the filters a bit.</p>;
    }

    return (
        <div className="board">
            {groups.map(([group, items]) => {
                const foundHere = items.filter((d) => found[d.key]).length;
                const headingId = `group-${group.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
                const done = foundHere === items.length;
                return (
                    <section key={group} className={done ? "group group--done" : "group"} aria-labelledby={headingId}>
                        <h2 id={headingId} className="group__title">
                            {group}
                            <span className="group__count">
                                {foundHere}/{items.length}
                                <span className="sr-only"> found</span>
                            </span>
                        </h2>
                        <ul className="tiles">
                            {items.map((d) =>
                                found[d.key] ? (
                                    <li key={d.key} className="tile tile--found" title={d.name}>
                                        <img
                                            src={d.image}
                                            alt={d.name}
                                            width="48"
                                            height="48"
                                            loading="lazy"
                                            decoding="async"
                                            referrerPolicy="no-referrer"
                                            onError={markBroken}
                                        />
                                        <span className="tile__name" aria-hidden="true">{d.name}</span>
                                    </li>
                                ) : (
                                    <li key={d.key} className="tile">
                                        <span className="sr-only">Not found yet</span>
                                    </li>
                                )
                            )}
                        </ul>
                    </section>
                );
            })}
        </div>
    );
}

export default memo(DragonBoard);

import {useRef, useState} from "react";
import {countActiveNames} from "../../hooks/useQuiz.js";
import {getClasses, getOrigins} from "../../lib/dragons.js";

function Choice({name, value, checked, onChange, children}) {
    return (
        <label className="seg">
            <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)}/>
            <span>{children}</span>
        </label>
    );
}

function Row({label, children}) {
    return (
        <fieldset className="opt">
            <legend className="opt__label">{label}</legend>
            <div className="opt__body">{children}</div>
        </fieldset>
    );
}

function FilterList({label, items, values, onToggle}) {
    const activeCount = items.filter((i) => values[i] !== false).length;
    return (
        <Row label={`${label} (${activeCount}/${items.length})`}>
            {items.map((item) => {
                const checked = values[item] !== false;
                return (
                    <label key={item} className="chip">
                        <input
                            type="checkbox"
                            checked={checked}
                            disabled={checked && activeCount === 1}
                            onChange={() => onToggle(item)}
                        />
                        <span>{item}</span>
                    </label>
                );
            })}
        </Row>
    );
}

function SettingsForm({settings, runInProgress, onApply, onCancel}) {
    const origins = getOrigins();
    const classes = getClasses();
    const [draft, setDraft] = useState(settings);
    const [limitText, setLimitText] = useState(String(settings.timeLimit));
    const [confirming, setConfirming] = useState(false);

    const set = (patch) => setDraft((d) => ({...d, ...patch}));
    const parsed = parseInt(limitText, 10);
    const limitInvalid = draft.timerMode === "down" && !(parsed >= 1 && parsed <= 180);
    const next = {...draft, timeLimit: limitInvalid ? settings.timeLimit : parsed || settings.timeLimit};
    const count = countActiveNames(next);
    const changed = JSON.stringify(next) !== JSON.stringify(settings);
    const canApply = count > 0 && !limitInvalid && changed;

    const toggle = (field, item) => set({[field]: {...draft[field], [item]: draft[field][item] === false}});

    const submit = (e) => {
        e.preventDefault();
        if (!canApply) return;
        if (runInProgress && !confirming) return setConfirming(true);
        onApply(next);
    };

    if (confirming) {
        return (
            <form onSubmit={submit} className="settings__confirm" role="alert">
                <p>Changing these settings starts your run over, so the dragons you've found get cleared. Still want to?</p>
                <div className="settings__actions">
                    <button type="button" className="btn btn--plain" onClick={() => setConfirming(false)}>
                        Never mind
                    </button>
                    <button type="submit" className="btn btn--danger">Start over</button>
                </div>
            </form>
        );
    }

    return (
        <form onSubmit={submit} className="settings__form">
            <Row label="Mode">
                <Choice name="mode" value="general" checked={draft.gameMode === "general"}
                        onChange={() => set({gameMode: "general"})}>All dragons</Choice>
                <Choice name="mode" value="class" checked={draft.gameMode === "class"}
                        onChange={() => set({gameMode: "class", focusClass: draft.focusClass || classes[0]})}>
                    One class
                </Choice>
                <Choice name="mode" value="origin" checked={draft.gameMode === "origin"}
                        onChange={() => set({gameMode: "origin", focusOrigin: draft.focusOrigin || origins[0]})}>
                    One origin
                </Choice>
            </Row>

            {draft.gameMode === "class" && (
                <Row label="Which class">
                    {classes.map((c) => (
                        <Choice key={c} name="focusClass" value={c} checked={draft.focusClass === c}
                                onChange={(v) => set({focusClass: v})}>{c}</Choice>
                    ))}
                </Row>
            )}

            {draft.gameMode === "origin" && (
                <Row label="Which origin">
                    {origins.map((o) => (
                        <Choice key={o} name="focusOrigin" value={o} checked={draft.focusOrigin === o}
                                onChange={(v) => set({focusOrigin: v})}>{o}</Choice>
                    ))}
                </Row>
            )}

            <Row label="Timer">
                <Choice name="timer" value="up" checked={draft.timerMode === "up"}
                        onChange={(v) => set({timerMode: v})}>∞ Stopwatch</Choice>
                <Choice name="timer" value="down" checked={draft.timerMode === "down"}
                        onChange={(v) => set({timerMode: v})}>Countdown</Choice>
                {draft.timerMode === "down" && (
                    <label className="mins">
                        <input
                            className="mins__input"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            max="180"
                            value={limitText}
                            aria-invalid={limitInvalid || undefined}
                            onChange={(e) => setLimitText(e.target.value)}
                        />
                        <span>min</span>
                        <span className="sr-only">(1 to 180)</span>
                    </label>
                )}
            </Row>

            <Row label="Group by">
                <Choice name="sort" value="class" checked={draft.sortMode === "class"}
                        onChange={(v) => set({sortMode: v})}>Class</Choice>
                <Choice name="sort" value="film" checked={draft.sortMode === "film"}
                        onChange={(v) => set({sortMode: v})}>Origin</Choice>
            </Row>

            {draft.gameMode !== "origin" && (
                <FilterList label="Origins" items={origins} values={draft.originFilters}
                            onToggle={(i) => toggle("originFilters", i)}/>
            )}
            {draft.gameMode !== "class" && (
                <FilterList label="Classes" items={classes} values={draft.classFilters}
                            onToggle={(i) => toggle("classFilters", i)}/>
            )}

            <div className="settings__foot">
                <p className={count === 0 ? "settings__count settings__count--bad" : "settings__count"} aria-live="polite">
                    {count === 0 ? "No dragons left with these settings." : `${count} dragons to find`}
                </p>
                <div className="settings__actions">
                    <button type="button" className="btn btn--plain" onClick={onCancel}>Cancel</button>
                    <button type="submit" className="btn btn--fire" disabled={!canApply}>Apply</button>
                </div>
            </div>
        </form>
    );
}

export default function SettingsPanel({settings, runInProgress, onApply}) {
    const ref = useRef(null);
    const [formKey, setFormKey] = useState(0);
    const close = () => {
        setFormKey((k) => k + 1);
        if (ref.current) ref.current.open = false;
    };

    const s = settings;
    const summary = [
        s.gameMode === "class" ? `${s.focusClass} class` : s.gameMode === "origin" ? s.focusOrigin : "All dragons",
        s.timerMode === "down" ? `${s.timeLimit} min` : "No time limit",
        s.sortMode === "film" ? "by origin" : "by class",
    ].join(" · ");

    return (
        <details ref={ref} className="settings">
            <summary className="settings__summary">
                <span className="settings__title">Settings</span>
                <span className="settings__current">{summary}</span>
            </summary>
            <SettingsForm
                key={`${formKey}-${JSON.stringify(settings)}`}
                settings={settings}
                runInProgress={runInProgress}
                onCancel={close}
                onApply={(next) => {
                    onApply(next);
                    close();
                }}
            />
        </details>
    );
}

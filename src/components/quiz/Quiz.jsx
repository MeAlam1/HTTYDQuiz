import {useState} from "react";
import useQuiz from "../../hooks/useQuiz.js";
import {describeTime, formatTime} from "../../lib/format.js";
import Dialog from "../Dialog.jsx";
import DragonBoard from "./DragonBoard.jsx";
import SettingsPanel from "./SettingsPanel.jsx";

export default function Quiz() {
    const q = useQuiz();
    const [confirmReset, setConfirmReset] = useState(false);

    const inProgress = q.status === "running" || q.status === "paused";
    const isPaused = q.status === "paused";
    const requestReset = () => (inProgress && q.foundCount > 0 ? setConfirmReset(true) : q.reset());

    let result = null;
    if (q.status === "finished") {
        result = {tone: "win", title: "You got them all!", text: `All ${q.total} dragons in ${formatTime(q.elapsedSec)}. Nice work, dragon rider.`};
    } else if (q.status === "timeout") {
        result = {tone: "lose", title: "Time's up!", text: `You got ${q.foundCount} of ${q.total}. So close!`};
    } else if (q.status === "stopped") {
        result = {tone: "lose", title: "Run over", text: `You got ${q.foundCount} of ${q.total} in ${formatTime(q.elapsedSec)}. Fancy another go?`};
    }

    return (
        <section className="quiz" aria-label="Quiz">
            <div className="bar">
                <label className="tab tab--field" htmlFor="guess">
                    <span className="tab__label">Name all dragons:</span>
                    <input
                        id="guess"
                        className="tab__input"
                        type="text"
                        value={q.guess}
                        onChange={(e) => q.onGuessChange(e.target.value)}
                        placeholder={isPaused ? "Paused" : "Type a dragon name"}
                        disabled={isPaused}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck="false"
                        enterKeyHint="done"
                    />
                </label>
                <p className="tab tab--stat">
                    <strong>{q.foundCount}</strong> / {q.total}
                    <span className="sr-only"> dragons found</span>
                </p>
                <p className="tab tab--stat">
                    <span aria-hidden="true">{q.settings.timerMode === "down" ? "Left:" : "Timer:"}&nbsp;<strong>{formatTime(q.displaySec)}</strong></span>
                    <span className="sr-only">{q.settings.timerMode === "down" ? "Time left" : "Time"} {describeTime(q.displaySec)}</span>
                </p>
            </div>

            <div className="actions">
                {isPaused ? (
                    <button type="button" className="btn btn--fire" onClick={q.resume}>Resume</button>
                ) : (
                    <button type="button" className="btn btn--fire" onClick={q.pause} disabled={q.status !== "running"}>
                        Pause
                    </button>
                )}
                <button type="button" className="btn btn--fire" onClick={q.stop} disabled={!inProgress}>Give up</button>
                <button type="button" className="btn btn--fire" onClick={requestReset} disabled={q.status === "idle" && !q.guess}>
                    Reset
                </button>
                <p className="actions__hint">The clock starts with your first letter. No need to press Enter.</p>
            </div>

            <div className="sr-only" aria-live="polite" aria-atomic="true">
                {q.lastFound ? `${q.lastFound} found. ${q.foundCount} of ${q.total}.` : ""}
            </div>

            <div aria-live="polite">
                {result && (
                    <div className={`result result--${result.tone}`}>
                        <div>
                            <p className="result__title">{result.title}</p>
                            <p className="result__text">{result.text}</p>
                        </div>
                        <button type="button" className="btn btn--fire" onClick={q.reset}>Play again</button>
                    </div>
                )}
            </div>

            <SettingsPanel settings={q.settings} runInProgress={inProgress} onApply={q.applySettings}/>

            <DragonBoard dragons={q.activeDragons} found={q.found} sortMode={q.settings.sortMode}/>

            <Dialog open={isPaused} onClose={q.resume} titleId="pause-title">
                <div className="dialog__body dialog__body--center">
                    <h1 id="pause-title" className="dialog__title">Paused</h1>
                    <p>
                        {q.foundCount} of {q.total} found, {formatTime(q.displaySec)}{" "}
                        {q.settings.timerMode === "down" ? "left" : "on the clock"}
                    </p>
                    <button type="button" className="btn btn--fire btn--big" onClick={q.resume} autoFocus>Resume</button>
                </div>
            </Dialog>

            <Dialog open={confirmReset} onClose={() => setConfirmReset(false)} titleId="reset-title">
                <div className="dialog__body">
                    <h1 id="reset-title" className="dialog__title">Reset this run?</h1>
                    <p>You've found {q.foundCount} dragons so far. Resetting wipes the board and the timer.</p>
                    <div className="dialog__actions">
                        <button type="button" className="btn btn--plain" onClick={() => setConfirmReset(false)} autoFocus>
                            Keep playing
                        </button>
                        <button
                            type="button"
                            className="btn btn--danger"
                            onClick={() => {
                                setConfirmReset(false);
                                q.reset();
                            }}
                        >
                            Reset
                        </button>
                    </div>
                </div>
            </Dialog>
        </section>
    );
}

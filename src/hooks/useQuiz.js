import {useCallback, useEffect, useMemo, useReducer, useState} from "react";
import {getDragons, normalizeName} from "../lib/dragons.js";

export const DEFAULT_SETTINGS = {
    gameMode: "general",
    focusClass: null,
    focusOrigin: null,
    sortMode: "class",
    timerMode: "up",
    timeLimit: 20,
    originFilters: {},
    classFilters: {},
};

export function isDragonActive(dragon, s) {
    if (s.gameMode === "class") return dragon.class === s.focusClass && s.originFilters[dragon.film] !== false;
    if (s.gameMode === "origin") return dragon.film === s.focusOrigin && s.classFilters[dragon.class] !== false;
    return s.originFilters[dragon.film] !== false && s.classFilters[dragon.class] !== false;
}

export function countActiveNames(settings) {
    return new Set(getDragons().filter((d) => isDragonActive(d, settings)).map((d) => d.key)).size;
}

const IDLE = {status: "idle", found: {}, accumulatedMs: 0, resumedAt: null};

function elapsedMs(run, now) {
    return run.accumulatedMs + (run.resumedAt ? now - run.resumedAt : 0);
}

function runReducer(run, action) {
    const {now} = action;
    switch (action.type) {
        case "guess": {
            const base = run.status === "running" ? run : {...IDLE, status: "running", resumedAt: now};
            if (!action.match || base.found[action.key]) return base;
            const found = {...base.found, [action.key]: true};
            if (Object.keys(found).length >= action.total) {
                return {...base, found, status: "finished", accumulatedMs: elapsedMs(base, now), resumedAt: null};
            }
            return {...base, found};
        }
        case "pause":
            return run.status === "running"
                ? {...run, status: "paused", accumulatedMs: elapsedMs(run, now), resumedAt: null}
                : run;
        case "resume":
            return run.status === "paused" ? {...run, status: "running", resumedAt: now} : run;
        case "stop":
            return run.status === "running" || run.status === "paused"
                ? {...run, status: "stopped", accumulatedMs: elapsedMs(run, now), resumedAt: null}
                : run;
        case "timeout":
            return run.status === "running"
                ? {...run, status: "timeout", accumulatedMs: action.limitMs, resumedAt: null}
                : run;
        case "reveal-all":
            return {...run, found: action.found, status: "finished", accumulatedMs: elapsedMs(run, now), resumedAt: null};
        case "reset":
            return IDLE;
        default:
            return run;
    }
}

export default function useQuiz() {
    const dragons = getDragons();
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);
    const [run, dispatch] = useReducer(runReducer, IDLE);
    const [guess, setGuess] = useState("");
    const [now, setNow] = useState(0);

    const activeDragons = useMemo(() => dragons.filter((d) => isDragonActive(d, settings)), [dragons, settings]);
    const activeKeys = useMemo(() => new Set(activeDragons.map((d) => d.key)), [activeDragons]);
    const total = activeKeys.size;
    const foundCount = Object.keys(run.found).filter((k) => activeKeys.has(k)).length;
    const limitMs = settings.timeLimit * 60 * 1000;

    useEffect(() => {
        if (run.status !== "running") return undefined;
        setNow(Date.now());
        const id = setInterval(() => setNow(Date.now()), 250);
        return () => clearInterval(id);
    }, [run.status]);

    const elapsed = run.status === "running" ? elapsedMs(run, now || Date.now()) : run.accumulatedMs;
    const elapsedSec = Math.floor(Math.max(0, elapsed) / 1000);
    const remainingSec = Math.max(0, settings.timeLimit * 60 - elapsedSec);
    const displaySec = settings.timerMode === "down" ? remainingSec : elapsedSec;

    useEffect(() => {
        if (settings.timerMode === "down" && run.status === "running" && elapsed >= limitMs) {
            dispatch({type: "timeout", now: Date.now(), limitMs});
        }
    }, [elapsed, limitMs, run.status, settings.timerMode]);

    const [lastFound, setLastFound] = useState("");

    const onGuessChange = useCallback(
        (value) => {
            setGuess(value);
            if (run.status === "paused" || value.trim() === "") return;
            const key = normalizeName(value);
            const alreadyFound = run.status === "running" && run.found[key];
            const match = activeKeys.has(key) && !alreadyFound;
            dispatch({type: "guess", key, match, total, now: Date.now()});
            if (match) {
                setGuess("");
                setLastFound(activeDragons.find((d) => d.key === key)?.name || "");
            }
        },
        [run, activeKeys, activeDragons, total]
    );

    const reset = useCallback(() => {
        dispatch({type: "reset"});
        setGuess("");
        setLastFound("");
    }, []);

    const applySettings = useCallback(
        (next) => {
            setSettings(next);
            reset();
        },
        [reset]
    );

    useEffect(() => {
        if (!import.meta.env.DEV) return undefined;
        window.completeGame = () => {
            const found = {};
            activeKeys.forEach((k) => (found[k] = true));
            dispatch({type: "reveal-all", found, now: Date.now()});
        };
        return () => delete window.completeGame;
    }, [activeKeys]);

    return {
        dragons,
        settings,
        applySettings,
        activeDragons,
        found: run.found,
        foundCount,
        total,
        status: run.status,
        elapsedSec,
        displaySec,
        guess,
        lastFound,
        onGuessChange,
        pause: () => dispatch({type: "pause", now: Date.now()}),
        resume: () => dispatch({type: "resume", now: Date.now()}),
        stop: () => dispatch({type: "stop", now: Date.now()}),
        reset,
    };
}

import {DRAGON_DATA_B64} from "../data/dragonsData.js";

function decodeBase64Utf8(value) {
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
}

export function normalizeName(value) {
    return value
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[‘’`]/g, "'")
        .replace(/[\s-]+/g, " ")
        .trim();
}

let cache = null;

export function getDragons() {
    if (cache) return cache;
    const decoded = JSON.parse(decodeBase64Utf8(DRAGON_DATA_B64));
    cache = decoded.map((d, id) => ({
        id,
        name: d.name,
        key: normalizeName(d.name),
        image: d.img,
        class: d.class,
        film: d.origin,
    }));
    return cache;
}

const byName = (a, b) => (a === "Unknown") - (b === "Unknown") || a.localeCompare(b);

export function getOrigins() {
    return [...new Set(getDragons().map((d) => d.film))].sort(byName);
}

export function getClasses() {
    return [...new Set(getDragons().map((d) => d.class))].sort(byName);
}

export {byName as compareGroupNames};

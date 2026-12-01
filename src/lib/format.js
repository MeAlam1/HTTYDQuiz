export function formatTime(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(s / 3600);
    const mins = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const secs = String(s % 60).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${mins}:${secs}` : `${mins}:${secs}`;
}

export function describeTime(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const parts = [];
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h) parts.push(`${h} hour${h === 1 ? "" : "s"}`);
    if (m) parts.push(`${m} minute${m === 1 ? "" : "s"}`);
    if (sec || parts.length === 0) parts.push(`${sec} second${sec === 1 ? "" : "s"}`);
    return parts.join(" ");
}

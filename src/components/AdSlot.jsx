import {useEffect, useRef} from "react";
import {ADS} from "../site.js";
import {adsReady} from "../lib/consent.js";

export default function AdSlot({slot, className = ""}) {
    const slotId = ADS.slots[slot];
    const insRef = useRef(null);
    const pushed = useRef(false);

    useEffect(() => {
        const ins = insRef.current;
        if (!ins || !ADS.enabled || !slotId) return undefined;
        let cancelled = false;

        const request = () => {
            adsReady.then(() => {
                if (cancelled || pushed.current || ins.getAttribute("data-adsbygoogle-status")) return;
                pushed.current = true;
                try {
                    (window.adsbygoogle = window.adsbygoogle || []).push({});
                } catch {
                    pushed.current = false;
                }
            });
        };

        if (!("IntersectionObserver" in window)) {
            request();
            return () => (cancelled = true);
        }
        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    io.disconnect();
                    request();
                }
            },
            {rootMargin: "300px 0px"}
        );
        io.observe(ins);
        return () => {
            cancelled = true;
            io.disconnect();
        };
    }, [slotId]);

    if (!ADS.enabled || !slotId) {
        if (import.meta.env.DEV) {
            return (
                <aside className={`ad-slot ad-slot--${slot} ad-slot--preview ${className}`} aria-label="Advertisement placeholder">
                    <span className="ad-slot__label">Ad slot "{slot}" (dev preview)</span>
                </aside>
            );
        }
        return null;
    }

    return (
        <aside className={`ad-slot ad-slot--${slot} ${className}`} aria-label="Advertisement">
            <span className="ad-slot__label">Advertisement</span>
            <ins ref={insRef} className="adsbygoogle ad-slot__unit" data-ad-client={ADS.client} data-ad-slot={slotId}/>
        </aside>
    );
}

import {NAV} from "../nav.js";

export default function NotFound() {
    return (
        <section className="panel lost" aria-labelledby="nf-title">
            <p className="lost__code" aria-hidden="true">404</p>
            <h1 id="nf-title" className="page-head__title">This page flew off with a Night Fury</h1>
            <p>We couldn't find that page. It might have moved, or maybe it never existed. Try one of these instead:</p>
            <ul className="lost__links">
                {NAV.map((item) => (
                    <li key={item.href}>
                        <a className="btn btn--fire" href={item.href}>{item.label}</a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

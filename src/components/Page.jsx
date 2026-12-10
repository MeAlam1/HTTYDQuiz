export function PageHeader({title, lead, crumb, parent, updated}) {
    return (
        <header className="page-head">
            {crumb && (
                <nav aria-label="Breadcrumb" className="crumbs">
                    <ol>
                        <li><a href="/">Quiz</a></li>
                        {parent && <li><a href={parent.href}>{parent.label}</a></li>}
                        <li aria-current="page">{crumb}</li>
                    </ol>
                </nav>
            )}
            <h1 className="page-head__title">{title}</h1>
            {lead && <p className="page-head__lead">{lead}</p>}
            {updated && <p className="page-head__meta">Last updated {updated}</p>}
        </header>
    );
}

export function Prose({children}) {
    return <div className="panel prose">{children}</div>;
}

export function CtaCard({title = "Think you've got what it takes?", text, href = "/", label = "Play the quiz"}) {
    return (
        <aside className="cta">
            <div>
                <p className="cta__title">{title}</p>
                {text && <p className="cta__text">{text}</p>}
            </div>
            <a className="btn btn--fire" href={href}>{label}</a>
        </aside>
    );
}

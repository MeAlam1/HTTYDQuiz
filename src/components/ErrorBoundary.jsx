import {Component} from "react";

export default class ErrorBoundary extends Component {
    state = {error: null};

    static getDerivedStateFromError(error) {
        return {error};
    }

    componentDidCatch(error, info) {
        if (import.meta.env.DEV) console.error(error, info);
    }

    render() {
        if (!this.state.error) return this.props.children;
        return (
            <div className="panel panel--error" role="alert">
                <h2 className="panel__title">Oops, something broke</h2>
                <p>
                    {this.props.label || "This part of the page"} didn't load properly. A quick reload usually sorts it out. If it
                    keeps happening, <a href="/contact/">give us a shout</a>.
                </p>
                <button type="button" className="btn btn--fire" onClick={() => window.location.reload()}>
                    Reload page
                </button>
            </div>
        );
    }
}

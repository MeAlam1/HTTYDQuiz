import {StrictMode} from "react";
import {renderToString} from "react-dom/server";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import HowToPlay from "./pages/HowToPlay.jsx";
import DragonClasses from "./pages/DragonClasses.jsx";
import DragonList from "./pages/DragonList.jsx";
import DragonProfile from "./pages/DragonProfile.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import Cookies from "./pages/Cookies.jsx";
import Terms from "./pages/Terms.jsx";
import NotFound from "./pages/NotFound.jsx";

const PAGES = {Home, HowToPlay, DragonClasses, DragonList, DragonProfile, About, Contact, Privacy, Cookies, Terms, NotFound};

export function render(route) {
    return renderToString(
        <StrictMode>
            <App path={route.path} Page={PAGES[route.page]}/>
        </StrictMode>
    );
}

export {ROUTES, NOT_FOUND, REDIRECTS} from "./routes.js";
export {SITE, ADS, ANALYTICS, NEEDS_CONSENT} from "./site.js";
export {headTags} from "./seo.js";

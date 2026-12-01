import "@fontsource-variable/nunito";
import "./styles.css";
import {StrictMode} from "react";
import {createRoot, hydrateRoot} from "react-dom/client";
import App from "./App.jsx";
import {loaders} from "./pages/index.js";
import {routeFor} from "./routes.js";
import {initConsent} from "./lib/consent.js";

const container = document.getElementById("root");
const route = container.dataset.page ? {page: container.dataset.page, path: container.dataset.path} : routeFor(location.pathname);

loaders[route.page]().then(({default: Page}) => {
    const app = (
        <StrictMode>
            <App path={route.path} Page={Page}/>
        </StrictMode>
    );
    if (container.firstElementChild) hydrateRoot(container, app);
    else createRoot(container).render(app);
});

initConsent();

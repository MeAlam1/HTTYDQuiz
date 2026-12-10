import ErrorBoundary from "./components/ErrorBoundary.jsx";
import Layout from "./components/Layout.jsx";

export default function App({path, Page}) {
    return (
        <Layout path={path}>
            <ErrorBoundary label="This page">
                <Page path={path}/>
            </ErrorBoundary>
        </Layout>
    );
}

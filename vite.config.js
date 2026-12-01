import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    base: "/",
    define: {
        __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
    },
    build: {
        manifest: true,
        target: "es2020",
        cssTarget: ["chrome111", "edge111", "firefox113", "safari16.4"],
    },
});

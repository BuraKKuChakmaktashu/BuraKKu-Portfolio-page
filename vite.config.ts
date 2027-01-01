import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// base "./" keeps asset links working under a sub-path such as GitHub Pages.
export default defineConfig({ base: "./", plugins: [react()] });

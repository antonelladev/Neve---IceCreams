import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: nombre del repositorio, para que funcione en GitHub Pages
export default defineConfig({
  base: "/icecream/",
  plugins: [react()],
});

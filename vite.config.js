import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import autoprefixer from "autoprefixer";
export default defineConfig({
  base: "/8-class-geometry/",
  plugins: [react()],
  css: {
    postcss: {
      plugins: [tailwind({ content: ["./src/**/*.jsx"] }), autoprefixer()],
    },
  },
});

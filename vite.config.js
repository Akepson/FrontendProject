import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "/FrontendProject/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        recruiter: resolve(root, "recruiter.html"),
        developer: resolve(root, "developer.html"),
        curious: resolve(root, "curious.html"),
      },
    },
  },
});

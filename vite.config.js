import { defineConfig } from "vite";

export default defineConfig({
  define: {
    __DEPLOY_URL__: JSON.stringify(process.env.URL ?? "http://localhost:5173"),
  },
});

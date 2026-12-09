import { cloudflare } from "@cloudflare/vite-plugin";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

// HOST=cloudflare builds the Worker. Anything else (the default) builds for Vercel or plain Node.
const onCloudflare = process.env.HOST === "cloudflare";

export default defineConfig({
  plugins: [onCloudflare ? cloudflare({ viteEnvironment: { name: "ssr" } }) : null, reactRouter()],
  resolve: { alias: { "~": new URL("./app", import.meta.url).pathname } },
});

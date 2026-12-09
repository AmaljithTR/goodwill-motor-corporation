import type { Config } from "@react-router/dev/config";
import { vercelPreset } from "@vercel/react-router/vite";

const cloudflare = process.env.HOST === "cloudflare";

export default {
  ssr: true,
  // Cloudflare's Vite plugin runs the server code through Vite's environment API.
  future: cloudflare ? { v8_viteEnvironmentApi: true } : {},
  // On Vercel the preset packages the server build for Vercel Functions.
  presets: process.env.HOST === "node" || cloudflare ? [] : [vercelPreset()],
} satisfies Config;

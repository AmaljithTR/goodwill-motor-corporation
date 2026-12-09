import { defineConfig } from "@playwright/test";

// BASE_URL points at a running build (Vercel build via `npm start`, or Cloudflare via `wrangler dev`).
// CHROMIUM_PATH lets CI or a sandbox use an already-installed browser.
export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox"] } : { args: ["--no-sandbox"] },
  },
});

import { defineConfig } from "vitest/config";

// Browser tests (apps/web/e2e) run with Playwright, not Vitest.
export default defineConfig({ test: { exclude: ["**/node_modules/**", "**/e2e/**", "**/build/**"] } });

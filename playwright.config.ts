import { defineConfig, devices } from "@playwright/test";

// Browser tests run against the built export: `bun run build` first, then `bun run test:browser`.
const port = 4173;
const base = process.env.PAGES_BASE_PATH ?? "";

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.pw.ts",
  workers: 2,
  fullyParallel: true,
  timeout: 180_000,
  reporter: "list",
  use: { ...devices["Desktop Chrome"], baseURL: `http://127.0.0.1:${port}${base}/`, contextOptions: { reducedMotion: "reduce" } },
  projects: [
    { name: "phone-375", use: { viewport: { width: 375, height: 740 } } },
    { name: "desktop-1280", use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: { command: "bun e2e/serve.ts", url: `http://127.0.0.1:${port}${base}/th/`, reuseExistingServer: false },
});

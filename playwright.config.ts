import { defineConfig, devices } from "@playwright/test";

// BASE_URL gesetzt (z. B. Vorschau-URL der Static Web App): Tests laufen gegen diese Adresse.
// Sonst baut Playwright die App und startet `vite preview` lokal.
const baseURL = process.env.BASE_URL;

export default defineConfig({
  testDir: "./e2e",
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: baseURL ?? "http://localhost:4173",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: baseURL
    ? undefined
    : {
        command: "npm run build && npm run preview",
        url: "http://localhost:4173",
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});

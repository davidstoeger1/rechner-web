import { defineConfig, devices } from "@playwright/test";

// Screenshots des Design-Entwurfs: startet die App lokal und führt specs/<TICKET>/screens.spec.ts aus.
export default defineConfig({
  testDir: "../specs",
  testMatch: "**/screens.spec.ts",
  reporter: "list",
  use: { baseURL: "http://localhost:4173", ...devices["Desktop Chrome"] },
  webServer: {
    command: "npm run build && npm run preview",
    cwd: "..",
    url: "http://localhost:4173",
    timeout: 120_000,
  },
});

import { expect, test } from "@playwright/test";

test("Prozentrechner über das Menü erreichen und rechnen", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Hauptmenü" }).getByRole("link", { name: "Prozent" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Prozent" })).toBeVisible();

  await page.getByLabel("Prozentsatz (%)").fill("20");
  await page.getByLabel("Grundwert").fill("1234,5");
  await page.getByRole("button", { name: "Berechnen" }).click();

  await expect(page.getByRole("status")).toContainText("246,90");
});

test("Direktaufruf einer Unterseite funktioniert (SPA-Fallback)", async ({ page }) => {
  await page.goto("/werkzeuge/prozent");
  await expect(page.getByRole("heading", { level: 1, name: "Prozent" })).toBeVisible();
});
